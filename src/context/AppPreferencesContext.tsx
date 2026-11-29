import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { UI_TRANSLATIONS, type UiTranslations } from '../data/terjemahan';
import { renameUserAcrossLeaderboards } from '../services/leaderboardService';
import type {
  DeviceUserProfile,
  Language,
  ThemeMode,
} from '../types/literacy';
import {
  loadDeviceUser,
  loadLanguage,
  loadTheme,
  logoutDeviceUser,
  registerDeviceUser,
  saveLanguage,
  saveTheme,
} from '../utils/userPreferences';

interface AppPreferencesContextValue {
  user: DeviceUserProfile | null;
  registerUser: (rawName: string) => DeviceUserProfile | null;
  logoutUser: () => void;
  theme: ThemeMode;
  setTheme: (nextTheme: ThemeMode) => void;
  toggleTheme: () => void;
  language: Language;
  setLanguage: (nextLanguage: Language) => void;
  t: UiTranslations;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(
  null
);

function getInitialUser(): DeviceUserProfile | null {
  const saved = loadDeviceUser();
  if (saved) {
    return saved;
  }
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return registerDeviceUser('Peserta Demo');
    }
  }
  return null;
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DeviceUserProfile | null>(() =>
    getInitialUser()
  );
  const [theme, setThemeState] = useState<ThemeMode>(() => loadTheme());
  const [language, setLanguageState] = useState<Language>(() => loadLanguage());

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#020617' : '#1d4ed8');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = UI_TRANSLATIONS[language].appTitle;
  }, [language]);

  // Menyimpan nama baru sekaligus menyinkronkan nama ke seluruh papan skor milik clientId ini
  const registerUser = useCallback((rawName: string) => {
    const registered = registerDeviceUser(rawName);
    if (registered) {
      setUser(registered);
      void renameUserAcrossLeaderboards(registered.clientId, registered.name);
    }
    return registered;
  }, []);

  // Mengeluarkan nama aktif agar pengguna dapat memasukkan nama baru (clientId tetap dipertahankan)
  const logoutUser = useCallback(() => {
    logoutDeviceUser();
    setUser(null);
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
    saveTheme(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      saveTheme(next);
      return next;
    });
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    saveLanguage(nextLanguage);
  }, []);

  const value = useMemo<AppPreferencesContextValue>(
    () => ({
      user,
      registerUser,
      logoutUser,
      theme,
      setTheme,
      toggleTheme,
      language,
      setLanguage,
      t: UI_TRANSLATIONS[language],
    }),
    [user, registerUser, logoutUser, theme, setTheme, toggleTheme, language, setLanguage]
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences(): AppPreferencesContextValue {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error(
      'useAppPreferences must be used inside AppPreferencesProvider'
    );
  }
  return ctx;
}
