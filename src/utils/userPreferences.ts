import type {
  DeviceUserProfile,
  Language,
  ThemeMode,
} from '../types/literacy';
import { PLAYER_NAME_STORAGE_KEY, type StorageLike } from './quizStorage';

export const CLIENT_ID_STORAGE_KEY = 'pldm_client_id_v1';
export const DEVICE_USER_STORAGE_KEY = 'pldm_device_user_v1';
export const THEME_STORAGE_KEY = 'pldm_theme_v1';
export const LANGUAGE_STORAGE_KEY = 'pldm_language_v1';

function getDefaultStorage(): StorageLike | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function normalizePlayerName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').slice(0, 40);
}

function generateClientId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return `client-${crypto.randomUUID()}`;
  }
  return `client-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Mengambil atau membuat clientId permanen untuk perangkat ini.
 * clientId disimpan sekali di localStorage dan tetap sama meskipun pengguna
 * keluar / mengganti nama agar skor leaderboard miliknya tetap tersinkronisasi.
 */
export function getOrCreateClientId(
  storage: StorageLike | null = getDefaultStorage()
): string {
  if (storage) {
    try {
      const existingId = storage.getItem(CLIENT_ID_STORAGE_KEY)?.trim();
      if (existingId && existingId.length >= 4) {
        return existingId;
      }

      // Migrasi mulus dari profil lama yang sebelumnya menyimpan deviceId
      const rawProfile = storage.getItem(DEVICE_USER_STORAGE_KEY);
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile) as Record<string, unknown>;
        const legacyId =
          typeof parsed.clientId === 'string' && parsed.clientId.trim().length >= 4
            ? parsed.clientId.trim()
            : typeof parsed.deviceId === 'string' && parsed.deviceId.trim().length >= 4
              ? parsed.deviceId.trim()
              : null;
        if (legacyId) {
          storage.setItem(CLIENT_ID_STORAGE_KEY, legacyId);
          return legacyId;
        }
      }
    } catch {
      // Lanjut membuat clientId baru bila bacaan gagal
    }
  }

  const created = generateClientId();
  if (storage) {
    try {
      storage.setItem(CLIENT_ID_STORAGE_KEY, created);
    } catch {
      // Abaikan error kuota penyimpanan
    }
  }
  return created;
}

/**
 * Memuat profil pengguna aktif pada perangkat ini, jika sudah mengisi nama.
 */
export function loadDeviceUser(
  storage: StorageLike | null = getDefaultStorage()
): DeviceUserProfile | null {
  if (!storage) {
    return null;
  }
  try {
    const raw = storage.getItem(DEVICE_USER_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') {
      return null;
    }
    const item = parsed as Record<string, unknown>;
    const rawId =
      typeof item.clientId === 'string' && item.clientId.trim().length > 0
        ? item.clientId.trim()
        : typeof item.deviceId === 'string' && item.deviceId.trim().length > 0
          ? item.deviceId.trim()
          : '';
    if (
      rawId.length === 0 ||
      typeof item.name !== 'string' ||
      normalizePlayerName(item.name).length < 2
    ) {
      return null;
    }

    // Pastikan clientId ikut tersimpan di kunci permanen
    try {
      if (!storage.getItem(CLIENT_ID_STORAGE_KEY)) {
        storage.setItem(CLIENT_ID_STORAGE_KEY, rawId);
      }
    } catch {
      // Abaikan error penyimpanan
    }

    return {
      clientId: rawId,
      deviceId: rawId,
      name: normalizePlayerName(item.name),
      registeredAt:
        typeof item.registeredAt === 'string'
          ? item.registeredAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

/**
 * Mendaftarkan atau memperbarui nama pengguna pada perangkat ini
 * menggunakan clientId permanen yang sama.
 */
export function registerDeviceUser(
  rawName: string,
  storage: StorageLike | null = getDefaultStorage()
): DeviceUserProfile | null {
  const cleanName = normalizePlayerName(rawName);
  if (cleanName.length < 2) {
    return null;
  }

  const clientId = getOrCreateClientId(storage);
  const profile: DeviceUserProfile = {
    clientId,
    deviceId: clientId,
    name: cleanName,
    registeredAt: new Date().toISOString(),
  };

  if (storage) {
    try {
      storage.setItem(CLIENT_ID_STORAGE_KEY, clientId);
      storage.setItem(DEVICE_USER_STORAGE_KEY, JSON.stringify(profile));
      storage.setItem(PLAYER_NAME_STORAGE_KEY, cleanName);
    } catch {
      // Abaikan error penyimpanan dengan aman
    }
  }

  return profile;
}

/**
 * Menghapus nama pengguna dari sesi aktif agar pengguna bisa memasukkan nama baru,
 * sambil tetap mempertahankan clientId permanen perangkat untuk sinkronisasi leaderboard.
 */
export function logoutDeviceUser(
  storage: StorageLike | null = getDefaultStorage()
): string | null {
  if (!storage) {
    return null;
  }
  const clientId = getOrCreateClientId(storage);
  try {
    storage.setItem(CLIENT_ID_STORAGE_KEY, clientId);
    if (typeof storage.removeItem === 'function') {
      storage.removeItem(DEVICE_USER_STORAGE_KEY);
      storage.removeItem(PLAYER_NAME_STORAGE_KEY);
    } else {
      storage.setItem(DEVICE_USER_STORAGE_KEY, '');
      storage.setItem(PLAYER_NAME_STORAGE_KEY, '');
    }
  } catch {
    // Abaikan error penyimpanan
  }
  return clientId;
}

export function loadTheme(
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
): ThemeMode {
  if (!storage) {
    return 'light';
  }
  try {
    const raw = storage.getItem(THEME_STORAGE_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(
  theme: ThemeMode,
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Abaikan error penyimpanan dengan aman
  }
}

export function loadLanguage(
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
): Language {
  if (!storage) {
    return 'id';
  }
  try {
    const raw = storage.getItem(LANGUAGE_STORAGE_KEY);
    return raw === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

export function saveLanguage(
  language: Language,
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) {
    return;
  }
  try {
    storage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Abaikan error penyimpanan dengan aman
  }
}
