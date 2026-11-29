import type {
  DeviceUserProfile,
  Language,
  ThemeMode,
} from '../types/literacy';
import type { StorageLike } from './quizStorage';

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

function generateDeviceId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return `dev-${crypto.randomUUID()}`;
  }
  return `dev-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Loads the permanently registered user profile for this device, if any.
 */
export function loadDeviceUser(
  storage: Pick<StorageLike, 'getItem'> | null = getDefaultStorage()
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
    if (
      typeof item.deviceId !== 'string' ||
      item.deviceId.trim().length === 0 ||
      typeof item.name !== 'string' ||
      normalizePlayerName(item.name).length < 2
    ) {
      return null;
    }
    return {
      deviceId: item.deviceId,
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
 * Registers the user's name on this device permanently (if already registered,
 * returns the existing profile so the name stays locked on this device).
 */
export function registerDeviceUser(
  rawName: string,
  storage: StorageLike | null = getDefaultStorage()
): DeviceUserProfile | null {
  const existing = loadDeviceUser(storage);
  if (existing) {
    return existing;
  }

  const cleanName = normalizePlayerName(rawName);
  if (cleanName.length < 2) {
    return null;
  }

  const profile: DeviceUserProfile = {
    deviceId: generateDeviceId(),
    name: cleanName,
    registeredAt: new Date().toISOString(),
  };

  if (storage) {
    try {
      storage.setItem(DEVICE_USER_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors gracefully
    }
  }

  return profile;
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
    // Ignore storage errors gracefully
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
    // Ignore storage errors gracefully
  }
}
