export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  avatar?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  restaurantId: string;
}

export const MOCK_USER: UserProfile = {
  id: 'user_1',
  name: 'Juan Dela Cruz',
  email: 'juan.delacruz@email.com',
  phone: '+63 912 345 6789',
  dateOfBirth: '1995-06-15',
};

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    userId: 'user_2',
    userName: 'Maria Santos',
    rating: 5,
    comment: 'Best lumpia in town! So crispy and delicious.',
    date: '2024-01-15',
    restaurantId: 'Lumpia ni Lola',
  },
  {
    id: 'rev_2',
    userId: 'user_3',
    userName: 'Pedro Reyes',
    rating: 4,
    comment: 'Great tapsilog! Sarap naman. Will order again.',
    date: '2024-01-14',
    restaurantId: 'Sinangag Express',
  },
  {
    id: 'rev_3',
    userId: 'user_4',
    userName: 'Ana Lopez',
    rating: 5,
    comment: 'Super sulit ang Halo-Halo Supreme!',
    date: '2024-01-13',
    restaurantId: 'Halo-Halo Paradise',
  },
];

export const PROMO_CODES = [
  { code: 'WELCOME20', discount: 20, minOrder: 200, description: '20% off for new users' },
  { code: 'PROMO50', discount: 50, minOrder: 500, description: '₱50 off' },
  { code: 'FREESHIP', discount: 0, minOrder: 300, description: 'Free delivery' },
  { code: 'NEWUSER', discount: 30, minOrder: 250, description: '30% off for new users' },
];

export const DELIVERY_AREAS = [
  { id: 'area_1', name: 'Campus', address: 'Main Building', fee: 25 },
  { id: 'area_2', name: 'Dormitory', address: 'Student Dormitory', fee: 30 },
  { id: 'area_3', name: 'Library', address: 'University Library', fee: 20 },
  { id: 'area_4', name: 'Sports Complex', address: 'Gymnasium', fee: 35 },
];

export const TIME_SLOTS = [
  { id: 'now', label: 'Now', estimated: '25-35 min' },
  { id: 'lunch', label: 'Lunch (12:00 PM)', estimated: '12:30 PM' },
  { id: 'dinner', label: 'Dinner (6:00 PM)', estimated: '6:30 PM' },
];

export const PAYMENT_METHODS = [
  { id: 'cod', name: 'Cash on Delivery', icon: 'fa-money-bill-wave', description: 'Pay when you receive' },
  { id: 'gcash', name: 'GCash', icon: 'fa-wallet', description: 'Pay with GCash' },
  { id: 'card', name: 'Credit/Debit Card', icon: 'fa-credit-card', description: 'Visa, Mastercard' },
];

export const APP_CONFIG = {
  name: 'FoodTarsi',
  version: '1.0.0',
  supportPhone: '1-800-FOOD',
  supportEmail: 'support@foodtarsi.com',
  deliveryRadius: 10,
  minOrderAmount: 100,
  maxOrderItems: 20,
};

export const getEstimatedTime = (restaurantDeliveryTime: string): string => {
  return restaurantDeliveryTime;
};

export const calculateDeliveryFee = (distance: number): number => {
  if (distance <= 2) return 0;
  if (distance <= 5) return 25;
  if (distance <= 10) return 40;
  return 60;
};