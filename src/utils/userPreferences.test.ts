import test from 'node:test';
import assert from 'node:assert/strict';
import type { StorageLike } from './quizStorage';
import {
  getOrCreateClientId,
  loadDeviceUser,
  loadLanguage,
  loadTheme,
  logoutDeviceUser,
  normalizePlayerName,
  registerDeviceUser,
  saveLanguage,
  saveTheme,
} from './userPreferences';

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
  };
}

test('registerDeviceUser & logoutDeviceUser keep a permanent clientId while allowing name changes', () => {
  const storage = createMemoryStorage();
  assert.equal(loadDeviceUser(storage), null);

  // Rejects names shorter than 2 chars
  assert.equal(registerDeviceUser(' A ', storage), null);
  assert.equal(loadDeviceUser(storage), null);

  // Registers first valid name and creates permanent clientId
  const first = registerDeviceUser('  Rahadanni   Oktaviano  ', storage);
  assert.ok(first !== null);
  assert.equal(first.name, 'Rahadanni Oktaviano');
  assert.ok(first.clientId.startsWith('client-'));
  assert.equal(first.deviceId, first.clientId);

  // Reload returns exact same profile
  const loaded = loadDeviceUser(storage);
  assert.deepEqual(loaded, first);

  // Logout clears active user session but preserves permanent clientId
  const preservedClientId = logoutDeviceUser(storage);
  assert.equal(preservedClientId, first.clientId);
  assert.equal(loadDeviceUser(storage), null);
  assert.equal(getOrCreateClientId(storage), first.clientId);

  // Re-registering with a new name reuses the EXACT same clientId
  const renamed = registerDeviceUser('Ikhwan', storage);
  assert.ok(renamed !== null);
  assert.equal(renamed.name, 'Ikhwan');
  assert.equal(renamed.clientId, first.clientId);
  assert.equal(loadDeviceUser(storage)?.name, 'Ikhwan');
});

test('theme and language preferences default safely and persist changes', () => {
  const storage = createMemoryStorage();
  assert.equal(loadTheme(storage), 'light');
  assert.equal(loadLanguage(storage), 'id');

  saveTheme('dark', storage);
  saveLanguage('en', storage);
  assert.equal(loadTheme(storage), 'dark');
  assert.equal(loadLanguage(storage), 'en');

  saveTheme('light', storage);
  saveLanguage('id', storage);
  assert.equal(loadTheme(storage), 'light');
  assert.equal(loadLanguage(storage), 'id');
});

test('normalizePlayerName trims whitespace and enforces 40-char cap', () => {
  assert.equal(normalizePlayerName('   Budi    Santoso  '), 'Budi Santoso');
  assert.equal(normalizePlayerName('a'.repeat(60)).length, 40);
});
