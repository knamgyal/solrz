import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import type { MMKV } from 'react-native-mmkv';

/* ============================================================
 * Storage Keys (centralized)
 * ============================================================ */
export const STORAGE_KEYS = {
  THEME_MODE: 'theme',
  SUNSET_TRANSITION: 'sunsetTransition',
} as const;

/* ============================================================
 * Storage Interface (App Contract)
 * ============================================================ */
export interface Storage {
  getString(key: string): Promise<string | null>;
  setString(key: string, value: string): Promise<void>;

  getBoolean(key: string): Promise<boolean | null>;
  setBoolean(key: string, value: boolean): Promise<void>;

  getNumber(key: string): Promise<number | null>;
  setNumber(key: string, value: number): Promise<void>;

  delete(key: string): Promise<void>;
  clearAll(): Promise<void>;
}

/* ============================================================
 * Optional Sync Interface (MMKV Only)
 * ============================================================ */
export interface SyncStorage {
  getStringSync(key: string): string | null;
  setStringSync(key: string, value: string): void;

  getBooleanSync(key: string): boolean | null;
  setBooleanSync(key: string, value: boolean): void;

  getNumberSync(key: string): number | null;
  setNumberSync(key: string, value: number): void;

  deleteSync(key: string): void;
  clearAllSync(): void;
}

/* ============================================================
 * AsyncStorage Adapter (Expo Go / Fallback)
 * ============================================================ */
class AsyncStorageAdapter implements Storage {
  async getString(key: string) {
    return AsyncStorage.getItem(key);
  }
  async setString(key: string, value: string) {
    await AsyncStorage.setItem(key, value);
  }

  async getBoolean(key: string) {
    const value = await AsyncStorage.getItem(key);
    return value === null ? null : value === 'true';
  }
  async setBoolean(key: string, value: boolean) {
    await AsyncStorage.setItem(key, String(value));
  }

  async getNumber(key: string) {
    const value = await AsyncStorage.getItem(key);
    if (value === null) return null;
    const num = Number(value);
    return Number.isNaN(num) ? null : num;
  }
  async setNumber(key: string, value: number) {
    await AsyncStorage.setItem(key, String(value));
  }

  async delete(key: string) {
    await AsyncStorage.removeItem(key);
  }
  async clearAll() {
    await AsyncStorage.clear();
  }
}

/* ============================================================
 * MMKV Adapter (Dev Client / Standalone / Production)
 * ============================================================ */
class MMKVAdapter implements Storage, SyncStorage {
  private mmkv: MMKV;

  constructor(instance: MMKV) {
    this.mmkv = instance;
  }

  /* Async wrappers for uniform API */
  async getString(key: string) { return this.getStringSync(key); }
  async setString(key: string, value: string) { this.setStringSync(key, value); }

  async getBoolean(key: string) { return this.getBooleanSync(key); }
  async setBoolean(key: string, value: boolean) { this.setBooleanSync(key, value); }

  async getNumber(key: string) { return this.getNumberSync(key); }
  async setNumber(key: string, value: number) { this.setNumberSync(key, value); }

  async delete(key: string) { this.deleteSync(key); }
  async clearAll() { this.clearAllSync(); }

  /* ============================================================
   * Synchronous MMKV operations
   * ============================================================ */
  getStringSync(key: string): string | null {
    return this.mmkv.getString(key) ?? null;
  }
  setStringSync(key: string, value: string) {
    this.mmkv.set(key, value);
  }

  getBooleanSync(key: string): boolean | null {
    return this.mmkv.contains(key) ? this.mmkv.getBoolean(key) : null;
  }
  setBooleanSync(key: string, value: boolean) {
    this.mmkv.set(key, value);
  }

  getNumberSync(key: string): number | null {
    return this.mmkv.contains(key) ? this.mmkv.getNumber(key) : null;
  }
  setNumberSync(key: string, value: number) {
    this.mmkv.set(key, value);
  }

  deleteSync(key: string) {
    this.mmkv.delete(key);
  }
  clearAllSync() {
    this.mmkv.clearAll();
  }
}

/* ============================================================
 * Environment Detection
 * ============================================================ */
const isExpoGo = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

/* ============================================================
 * Storage Selection
 * ============================================================ */
let storageInstance: Storage;
let storageType: 'AsyncStorage' | 'MMKV';

if (isExpoGo) {
  __DEV__ && console.log('[Storage] Using AsyncStorage (Expo Go)');
  storageInstance = new AsyncStorageAdapter();
  storageType = 'AsyncStorage';
} else {
  try {
    const { MMKV } = require('react-native-mmkv') as {
      MMKV: new () => MMKV;
    };
    __DEV__ && console.log('[Storage] Using MMKV (Dev Client / Standalone)');
    storageInstance = new MMKVAdapter(new MMKV());
    storageType = 'MMKV';
  } catch (error) {
    console.warn('[Storage] MMKV unavailable, falling back to AsyncStorage', error);
    storageInstance = new AsyncStorageAdapter();
    storageType = 'AsyncStorage';
  }
}

/* ============================================================
 * Export Singleton + Helper
 * ============================================================ */
export const storage: Storage = storageInstance;

/**
 * Returns the current storage backend type ('AsyncStorage' or 'MMKV').
 * Useful for debugging or developer settings.
 */
export function getStorageType(): 'AsyncStorage' | 'MMKV' {
  return storageType;
}

/**
 * Returns the optional SyncStorage interface if using MMKV.
 * Null if running in Expo Go fallback.
 */
export const syncStorage: SyncStorage | null =
  storageInstance instanceof MMKVAdapter ? storageInstance : null;

