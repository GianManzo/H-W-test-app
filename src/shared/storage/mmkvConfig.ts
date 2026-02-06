import { MMKV, createMMKV } from 'react-native-mmkv';

export const storage = createMMKV({
  id: 'encrypted-user-storage',
  encryptionKey: 'secure-key-placeholder-replace-in-prod',
});

export const clientStorage = {
  setItem: (key: string, value: string) => {
    storage.set(key, value);
    return Promise.resolve();
  },
  getItem: (key: string) => {
    const value = storage.getString(key);
    return Promise.resolve(value);
  },
  removeItem: (key: string) => {
    storage.remove(key);
    return Promise.resolve();
  },
};
