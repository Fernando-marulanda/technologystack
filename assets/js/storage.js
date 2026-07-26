/**
 * storage.js
 * Wrapper seguro para LocalStorage.
 */

export const Storage = {
  get(key, defaultValue = null) {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.warn(`Error leyendo de LocalStorage la key "${key}":`, error);
      return defaultValue;
    }
  },

  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn(`Error escribiendo en LocalStorage la key "${key}":`, error);
      return false;
    }
  },

  remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.warn(`Error eliminando de LocalStorage la key "${key}":`, error);
    }
  }
};
