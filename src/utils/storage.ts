const STORAGE_PREFIX = 'foodtarsi_';

export const LocalStorage = {
  get: <T>(key: string): T | null => {
    try {
      const item = sessionStorage.getItem(STORAGE_PREFIX + key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`[Storage] Failed to get ${key}:`, error);
      return null;
    }
  },

  set: <T>(key: string, value: T): void => {
    try {
      sessionStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (error) {
      console.error(`[Storage] Failed to set ${key}:`, error);
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        console.error('[Storage] Storage quota exceeded');
      }
    }
  },

  remove: (key: string): void => {
    try {
      sessionStorage.removeItem(STORAGE_PREFIX + key);
    } catch (error) {
      console.error(`[Storage] Failed to remove ${key}:`, error);
    }
  },

  clear: (): void => {
    try {
      const keys = Object.keys(sessionStorage).filter(k => k.startsWith(STORAGE_PREFIX));
      keys.forEach(key => sessionStorage.removeItem(key));
    } catch (error) {
      console.error('[Storage] Failed to clear:', error);
    }
  },

  keys: (): string[] => {
    try {
      return Object.keys(sessionStorage)
        .filter(k => k.startsWith(STORAGE_PREFIX))
        .map(k => k.replace(STORAGE_PREFIX, ''));
    } catch {
      return [];
    }
  },

  has: (key: string): boolean => {
    return sessionStorage.getItem(STORAGE_PREFIX + key) !== null;
  }
};

export const STORAGE_KEYS = {
  USER: 'user',
  CART: 'cart',
  FAVORITES: 'favorites',
  RECENT_SEARCHES: 'recent_searches',
  SAVED_ADDRESSES: 'saved_addresses',
  PAYMENT_METHODS: 'payment_methods',
  NOTIFICATION_PREFS: 'notification_prefs',
  ORDER_HISTORY: 'order_history',
  ONBOARDING_COMPLETE: 'onboarding_complete',
} as const;