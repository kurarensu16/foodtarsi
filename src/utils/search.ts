import { LocalStorage, STORAGE_KEYS } from './storage';

export interface SearchResult {
  type: 'restaurant' | 'menu';
  id: string;
  name: string;
  description: string;
  image: string;
  price?: string;
  restaurantName?: string;
  category?: string;
}

const MAX_RECENT_SEARCHES = 10;

export const saveSearchQuery = (query: string): void => {
  if (!query.trim()) return;

  const recent = getRecentSearches();
  const filtered = recent.filter(s => s.toLowerCase() !== query.toLowerCase());
  const updated = [query, ...filtered].slice(0, MAX_RECENT_SEARCHES);

  LocalStorage.set(STORAGE_KEYS.RECENT_SEARCHES, updated);
};

export const getRecentSearches = (): string[] => {
  return LocalStorage.get<string[]>(STORAGE_KEYS.RECENT_SEARCHES) || [];
};

export const clearRecentSearches = (): void => {
  LocalStorage.remove(STORAGE_KEYS.RECENT_SEARCHES);
};

export interface Restaurant {
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  imageSrc: string;
  imageAlt?: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  imageSrc: string;
  isPopular?: boolean;
  restaurantName?: string;
  category?: string;
}

export const searchRestaurants = (query: string, restaurants: Restaurant[]): Restaurant[] => {
  if (!query.trim()) return restaurants;

  const lowerQuery = query.toLowerCase();
  return restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(lowerQuery) ||
    restaurant.cuisine.toLowerCase().includes(lowerQuery)
  );
};

export const searchMenuItems = (
  query: string,
  menuData: Record<string, { categories: { name: string; items: MenuItem[] }[] }>
): SearchResult[] => {
  if (!query.trim()) return [];

  const lowerQuery = query.toLowerCase();
  const results: SearchResult[] = [];

  Object.entries(menuData).forEach(([restaurantName, data]) => {
    data.categories.forEach(category => {
      category.items.forEach(item => {
        if (
          item.name.toLowerCase().includes(lowerQuery) ||
          item.description.toLowerCase().includes(lowerQuery)
        ) {
          results.push({
            type: 'menu',
            id: item.id.toString(),
            name: item.name,
            description: item.description,
            image: item.imageSrc,
            price: item.price,
            restaurantName,
            category: category.name,
          });
        }
      });
    });
  });

  return results;
};

export const globalSearch = (
  query: string,
  restaurants: Restaurant[],
  menuData: Record<string, any>
): { restaurants: Restaurant[]; menuItems: SearchResult[] } => {
  const matchedRestaurants = searchRestaurants(query, restaurants);
  const matchedMenuItems = searchMenuItems(query, menuData);

  return {
    restaurants: matchedRestaurants,
    menuItems: matchedMenuItems,
  };
};

export const filterByCategory = (
  category: string,
  restaurants: Restaurant[]
): Restaurant[] => {
  if (category === 'All') return restaurants;

  const categoryMap: Record<string, string[]> = {
    'Pinoy Favorites': ['adobo', 'sinigang', 'kaldereta', 'menudo', 'lechon', 'bbq'],
    'Silog': ['silog', 'tapsilog', 'tocilog', 'longganisa', 'bangus'],
    'Pulutan': ['bbq', 'inihaw', 'isaw', 'sisig', 'chicharon'],
    'Goto & Lugaw': ['goto', 'lugaw', 'arroz', 'caldo', 'lomi'],
    'Desserts': ['halo-halo', 'leche flan', 'bibingka', 'sapin', 'maja'],
    'Drinks': ['shake', 'buko', 'milktea', 'mais'],
    'Rice Meals': ['rice', 'sinangag', 'silog'],
    'Gulay': ['ginataan', 'vegetable', 'pinakbet', 'laing'],
    'Merienda': ['lumpia', 'turon', 'empanada', 'banana cue', 'camote'],
  };

  const keywords = categoryMap[category] || [category.toLowerCase()];

  return restaurants.filter(restaurant => {
    const searchText = `${restaurant.name} ${restaurant.cuisine}`.toLowerCase();
    return keywords.some(keyword => searchText.includes(keyword));
  });
};