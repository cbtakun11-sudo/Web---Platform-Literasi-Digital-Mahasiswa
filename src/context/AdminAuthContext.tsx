import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import {
  configuredAdminEmails,
  firebaseAuth,
  firebaseDb,
  googleAuthProvider,
  isFirebaseConfigured,
} from '../lib/firebase';

export type AdminAuthErrorCode =
  | 'not-configured'
  | 'not-authorized'
  | 'popup-closed'
  | 'network-error'
  | null;

interface AdminAuthContextValue {
  adminUser: User | null;
  isAdmin: boolean;
  isFirebaseReady: boolean;
  authLoading: boolean;
  authError: AdminAuthErrorCode;
  loginAdmin: () => Promise<void>;
  logoutAdmin: () => Promise<void>;
  clearAuthError: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

// Memeriksa apakah akun Google yang masuk terdaftar sebagai Admin resmi
async function verifyIsAdminUser(user: User): Promise<boolean> {
  const email = user.email?.trim().toLowerCase() ?? '';
  if (!user.emailVerified || !email) {
    return false;
  }

  // 1. Cek terhadap daftar email admin dari Environment Variable VITE_ADMIN_EMAIL
  if (configuredAdminEmails.includes(email)) {
    return true;
  }

  // 2. Cek koleksi /admins/{uid} di Firestore sebagai alternatif daftar admin
  if (firebaseDb) {
    try {
      const adminDoc = await getDoc(doc(firebaseDb, 'admins', user.uid));
      if (adminDoc.exists() && adminDoc.data()?.role === 'admin') {
        return true;
      }
    } catch {
      // Abaikan jika koleksi admins belum dibuat atau sedang offline
    }
  }

  return false;
}

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<AdminAuthErrorCode>(null);

  const isFirebaseReady = Boolean(
    isFirebaseConfigured && firebaseAuth && googleAuthProvider
  );

  // Memantau status sesi login admin secara real-time saat aplikasi dibuka
  useEffect(() => {
    const auth = firebaseAuth;
    if (!auth) {
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setAdminUser(null);
        setIsAdmin(false);
        return;
      }

      const allowed = await verifyIsAdminUser(user);
      if (allowed) {
        setAdminUser(user);
        setIsAdmin(true);
        setAuthError(null);
      } else {
        // Jika akun bukan admin, keluarkan sesi secara otomatis demi keamanan
        setAdminUser(null);
        setIsAdmin(false);
        try {
          await signOut(auth);
        } catch {
          // Abaikan error signOut
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Proses Login Admin menggunakan akun Google via Firebase Authentication
  const loginAdmin = useCallback(async () => {
    if (!isFirebaseReady || !firebaseAuth || !googleAuthProvider) {
      setAuthError('not-configured');
      return;
    }

    setAuthLoading(true);
    setAuthError(null);
    try {
      const credential = await signInWithPopup(firebaseAuth, googleAuthProvider);
      const allowed = await verifyIsAdminUser(credential.user);

      if (!allowed) {
        await signOut(firebaseAuth);
        setAdminUser(null);
        setIsAdmin(false);
        setAuthError('not-authorized');
      } else {
        setAdminUser(credential.user);
        setIsAdmin(true);
        setAuthError(null);
      }
    } catch (error) {
      const code =
        typeof error === 'object' && error !== null && 'code' in error
          ? String((error as { code?: string }).code)
          : '';
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        setAuthError('popup-closed');
      } else {
        setAuthError('network-error');
      }
    } finally {
      setAuthLoading(false);
    }
  }, [isFirebaseReady]);

  // Proses Logout Admin untuk mengakhiri sesi hak akses reset papan skor
  const logoutAdmin = useCallback(async () => {
    if (!firebaseAuth) {
      setAdminUser(null);
      setIsAdmin(false);
      return;
    }

    setAuthLoading(true);
    try {
      await signOut(firebaseAuth);
      setAdminUser(null);
      setIsAdmin(false);
      setAuthError(null);
    } catch {
      setAuthError('network-error');
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  // Hilangkan notifikasi gagal login admin secara otomatis setelah 4 detik
  useEffect(() => {
    if (!authError) {
      return;
    }
    const timer = window.setTimeout(() => {
      setAuthError(null);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [authError]);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      adminUser,
      isAdmin,
      isFirebaseReady,
      authLoading,
      authError,
      loginAdmin,
      logoutAdmin,
      clearAuthError,
    }),
    [
      adminUser,
      isAdmin,
      isFirebaseReady,
      authLoading,
      authError,
      loginAdmin,
      logoutAdmin,
      clearAuthError,
    ]
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
