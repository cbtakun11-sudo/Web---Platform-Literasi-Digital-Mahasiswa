import test from 'node:test';
import assert from 'node:assert/strict';
import type { StorageLike } from './quizStorage';
import {
  loadDeviceUser,
  loadLanguage,
  loadTheme,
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
  };
}

test('registerDeviceUser locks the first valid name on this device and refuses overwrites', () => {
  const storage = createMemoryStorage();
  assert.equal(loadDeviceUser(storage), null);

  // Rejects names shorter than 2 chars
  assert.equal(registerDeviceUser(' A ', storage), null);
  assert.equal(loadDeviceUser(storage), null);

  // Registers first valid name
  const first = registerDeviceUser('  Alya   Rahma  ', storage);
  assert.ok(first !== null);
  assert.equal(first.name, 'Alya Rahma');
  assert.ok(first.deviceId.startsWith('dev-'));

  // Subsequent reload returns exact same locked profile
  const loaded = loadDeviceUser(storage);
  assert.deepEqual(loaded, first);

  // Trying to register a different name returns the original locked profile
  const secondAttempt = registerDeviceUser('Nama Lain', storage);
  assert.deepEqual(secondAttempt, first);
  assert.equal(loadDeviceUser(storage)?.name, 'Alya Rahma');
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
