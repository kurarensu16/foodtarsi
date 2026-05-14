interface CacheItem<T> {
  data: T;
  timestamp: number;
}

export class SimpleCache {
  private cache: Map<string, CacheItem<any>>;
  private ttl: number;

  constructor(ttlMinutes: number = 5) {
    this.cache = new Map();
    this.ttl = ttlMinutes * 60 * 1000;
  }

  set<T>(key: string, data: T): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    if (!item) return null;

    if (Date.now() - item.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }

    return item.data as T;
  }

  has(key: string): boolean {
    const item = this.cache.get(key);
    if (!item) return false;

    if (Date.now() - item.timestamp > this.ttl) {
      this.cache.delete(key);
      return false;
    }

    return true;
  }

  delete(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
  }

  getSize(): number {
    return this.cache.size;
  }

  setTtl(ttlMinutes: number): void {
    this.ttl = ttlMinutes * 60 * 1000;
  }
}

export const appCache = new SimpleCache(5);

export const withCache = async <T>(
  key: string,
  fetcher: () => Promise<T>,
  cache: SimpleCache = appCache
): Promise<T> => {
  const cached = cache.get<T>(key);
  if (cached) {
    return cached;
  }

  const data = await fetcher();
  cache.set(key, data);
  return data;
};

export const invalidateCache = (pattern?: string): void => {
  if (!pattern) {
    appCache.clear();
    return;
  }

  const keys = Array.from(appCache['cache'].keys());
  keys.forEach(key => {
    if (key.includes(pattern)) {
      appCache.delete(key);
    }
  });
};

export const cacheKeys = {
  RESTAURANTS: 'restaurants',
  MENU: (name: string) => `menu_${name}`,
  USER: 'user',
  CART: 'cart',
  ORDERS: 'orders',
  SEARCH: (query: string) => `search_${query}`,
} as const;