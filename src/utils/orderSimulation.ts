import { LocalStorage, STORAGE_KEYS } from './storage';

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivering' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  restaurantName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
  deliveryAddress: string;
}

export interface OrderItem {
  id: number;
  name: string;
  price: string;
  quantity: number;
  imageSrc: string;
}

export interface OrderProgress {
  status: OrderStatus;
  message: string;
  icon: string;
}

const ORDER_PROGRESS_MAP: Record<OrderStatus, OrderProgress> = {
  pending: { status: 'pending', message: 'Order placed, waiting for confirmation', icon: 'fa-clock' },
  confirmed: { status: 'confirmed', message: 'Order confirmed by restaurant', icon: 'fa-check-circle' },
  preparing: { status: 'preparing', message: 'Restaurant is preparing your food', icon: 'fa-utensils' },
  ready: { status: 'ready', message: 'Your order is ready for pickup', icon: 'fa-bag-shopping' },
  delivering: { status: 'delivering', message: 'Rider is on the way', icon: 'fa-motorcycle' },
  delivered: { status: 'delivered', message: 'Order delivered! Enjoy your meal', icon: 'fa-house' },
  cancelled: { status: 'cancelled', message: 'Order has been cancelled', icon: 'fa-xmark-circle' },
};

const STATUS_ORDER: OrderStatus[] = ['pending', 'preparing', 'ready', 'delivering', 'delivered'];

export const generateOrderId = (): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substr(2, 4).toUpperCase();
  return `FT-${timestamp}-${random}`;
};

export const createOrder = (
  restaurantName: string,
  items: OrderItem[],
  total: number,
  deliveryAddress: string
): Order => {
  const now = new Date();
  const estimatedMinutes = 25 + Math.floor(Math.random() * 15);
  const estimatedTime = new Date(now.getTime() + estimatedMinutes * 60000);

  const order: Order = {
    id: generateOrderId(),
    restaurantName,
    items,
    total,
    status: 'pending',
    createdAt: now.toISOString(),
    estimatedDelivery: estimatedTime.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' }),
    deliveryAddress,
  };

  const existingOrders = LocalStorage.get<Order[]>(STORAGE_KEYS.ORDER_HISTORY) || [];
  LocalStorage.set(STORAGE_KEYS.ORDER_HISTORY, [order, ...existingOrders]);

  return order;
};

export const getOrderHistory = (): any[] => {
  try {
    return JSON.parse(sessionStorage.getItem('foodtarsi_orders') || '[]');
  } catch (err) {
    console.error('Failed to get order history from sessionStorage:', err);
    return [];
  }
};

export const getOrderById = (orderId: string): any | null => {
  const orders = getOrderHistory();
  return orders.find((o: any) => o.id === orderId) || null;
};

export const updateOrderStatus = (orderId: string, status: OrderStatus): any | null => {
  const orders = getOrderHistory();
  const index = orders.findIndex((o: any) => o.id === orderId);

  if (index === -1) return null;

  orders[index].status = status;
  try {
    sessionStorage.setItem('foodtarsi_orders', JSON.stringify(orders));
  } catch (err) {
    console.error('Failed to update order status in sessionStorage:', err);
  }
  return orders[index];
};

export const getNextStatus = (currentStatus: OrderStatus): OrderStatus | null => {
  const currentIndex = STATUS_ORDER.indexOf(currentStatus);
  if (currentIndex === -1 || currentIndex === STATUS_ORDER.length - 1) {
    return null;
  }
  return STATUS_ORDER[currentIndex + 1];
};

export const getOrderProgress = (status: OrderStatus): OrderProgress => {
  return ORDER_PROGRESS_MAP[status] || ORDER_PROGRESS_MAP.pending;
};

export const simulateOrderProgress = (
  orderId: string,
  onProgress: (progress: OrderProgress, status: OrderStatus) => void,
  intervalMs: number = 5000
): (() => void) => {
  const order = getOrderById(orderId);
  if (!order) return () => {};

  let currentIndex = STATUS_ORDER.indexOf(order.status);
  if (currentIndex === -1) currentIndex = 0;

  const timer = setInterval(() => {
    if (currentIndex < STATUS_ORDER.length - 1) {
      currentIndex++;
      const newStatus = STATUS_ORDER[currentIndex];
      updateOrderStatus(orderId, newStatus);
      onProgress(ORDER_PROGRESS_MAP[newStatus], newStatus);

      if (newStatus === 'delivered') {
        clearInterval(timer);
      }
    } else {
      clearInterval(timer);
    }
  }, intervalMs);

  return () => clearInterval(timer);
};

export const getStatusStep = (status: OrderStatus): number => {
  const map: Record<OrderStatus, number> = {
    pending: 0,
    confirmed: 1,
    preparing: 2,
    ready: 3,
    delivering: 4,
    delivered: 5,
    cancelled: -1,
  };
  return map[status] ?? 0;
};

export const cancelOrder = (orderId: string): boolean => {
  return updateOrderStatus(orderId, 'cancelled') !== null;
};