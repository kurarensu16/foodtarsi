import { LocalStorage, STORAGE_KEYS } from "./storage";

export const getFavorites = (): string[] => {
  return LocalStorage.get<string[]>(STORAGE_KEYS.FAVORITES) || [];
};

export const toggleFavorite = (name: string): string[] => {
  const current = getFavorites();
  const updated = current.includes(name)
    ? current.filter(f => f !== name)
    : [...current, name];
  LocalStorage.set(STORAGE_KEYS.FAVORITES, updated);
  return updated;
};

export const isFavorite = (name: string): boolean => {
  return getFavorites().includes(name);
};