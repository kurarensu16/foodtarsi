"use client";

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { notify } from '../utils/notifications';

// Types
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageSrc: string;
  restaurant: string;
  restaurantId: string;
  size?: string;
  customizations?: string[];
}

export interface CartState {
  items: CartItem[];
  total: number;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  itemCount: number;
}

interface CartContextType {
  cart: CartState;
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
  getItemQuantity: (id: string) => number;
}

// Storage keys
const STORAGE_KEYS = {
  CART: 'foodtarsi_cart',
  USER: 'foodtarsi_user',
  PREFERENCES: 'foodtarsi_preferences'
} as const;

// Action types
type CartAction =
  | { type: 'ADD_TO_CART'; payload: Omit<CartItem, 'quantity'> }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartItem[] };

// Cart reducer
const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        const updatedItems = state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        return calculateCartTotals({ ...state, items: updatedItems });
      } else {
        const newItems = [...state.items, { ...action.payload, quantity: 1 }];
        return calculateCartTotals({ ...state, items: newItems });
      }
    }

    case 'REMOVE_FROM_CART': {
      const filteredItems = state.items.filter(item => item.id !== action.payload);
      return calculateCartTotals({ ...state, items: filteredItems });
    }

    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        const filteredItems = state.items.filter(item => item.id !== action.payload.id);
        return calculateCartTotals({ ...state, items: filteredItems });
      }
      
      const updatedItems = state.items.map(item =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      );
      return calculateCartTotals({ ...state, items: updatedItems });
    }

    case 'CLEAR_CART':
      return calculateCartTotals({ ...state, items: [] });

    case 'LOAD_CART':
      return calculateCartTotals({ ...state, items: action.payload });

    default:
      return state;
  }
};

// Calculate cart totals
const calculateCartTotals = (state: CartState): CartState => {
  const subtotal = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = state.items.length > 0 ? 25 : 0; // Fixed delivery fee
  const tax = subtotal * 0.12; // 12% tax
  const total = subtotal + deliveryFee + tax;
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    ...state,
    subtotal,
    deliveryFee,
    tax,
    total,
    itemCount
  };
};

// Initial state
const initialState: CartState = {
  items: [],
  subtotal: 0,
  deliveryFee: 0,
  tax: 0,
  total: 0,
  itemCount: 0
};

// Create context
const CartContext = createContext<CartContextType | undefined>(undefined);

// Provider component
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from sessionStorage on mount
  useEffect(() => {
    try {
      const savedCart = sessionStorage.getItem(STORAGE_KEYS.CART);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: parsedCart.items || [] });
      }
    } catch (error) {
      console.error('Failed to load cart from sessionStorage:', error);
    }
  }, []);

  // Save cart to sessionStorage whenever it changes
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (error) {
      console.error('Failed to save cart to sessionStorage:', error);
    }
  }, [cart]);

  // Cart actions
  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    const existing = cart.items.find(i => i.id === item.id);
    dispatch({ type: 'ADD_TO_CART', payload: item });
    if (existing) {
      notify.success(`Added another ${item.name} to cart`);
    } else {
      notify.success(`${item.name} added to cart`);
    }
  };

  const removeFromCart = (id: string) => {
    const item = cart.items.find(i => i.id === id);
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
    if (item) notify.info(`${item.name} removed from cart`);
  };

  const updateQuantity = (id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
    notify.info('Cart cleared');
  };

  const isInCart = (id: string) => {
    return cart.items.some(item => item.id === id);
  };

  const getItemQuantity = (id: string) => {
    const item = cart.items.find(item => item.id === id);
    return item ? item.quantity : 0;
  };

  const value: CartContextType = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

// Hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Export storage keys for other components
export { STORAGE_KEYS };
