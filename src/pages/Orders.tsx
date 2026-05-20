import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { ORDER_ITEMS } from "../lib/images";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageSrc: string;
  restaurant: string;
}

interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  address: string;
  paymentMethod: string;
  status: 'pending' | 'preparing' | 'ready' | 'delivering' | 'delivered';
  timestamp: string;
  estimatedDelivery: string;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('foodtarsi_orders');
      if (saved) {
        setOrders(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load orders from sessionStorage:', e);
    }
  }, []);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'preparing':
        return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'ready':
        return 'bg-teal-100 text-teal-800 border border-teal-200';
      case 'delivering':
        return 'bg-indigo-100 text-indigo-800 border border-indigo-200';
      case 'delivered':
        return 'bg-green-100 text-green-800 border border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/home" />
      <main className="pb-28 px-6 pt-4 max-w-4xl mx-auto">
        <h1 className="headline-lg text-on-surface mb-6">My Orders</h1>

        {/* Dynamic Orders List */}
        {orders.length > 0 && (
          <div className="space-y-4 mb-8">
            <h2 className="label-lg text-primary font-bold uppercase tracking-wider mb-2">Recent Transactions</h2>
            {orders.map((order) => (
              <Link to={`/tracking/${order.id}`} key={order.id} className="block card p-5 hover:shadow-md transition-all duration-200 cursor-pointer border-primary/20 bg-primary/[0.01]">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="label-lg text-on-surface-variant font-bold">
                      Order #{order.id}
                    </p>
                    <p className="body-md text-on-surface font-semibold mt-1">
                      {order.items[0]?.restaurant || "FoodTarsi Order"}
                    </p>
                    <p className="label-sm text-on-surface-variant">
                      Placed on {new Date(order.timestamp).toLocaleDateString()} at {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full label-sm font-semibold capitalize ${getStatusStyle(order.status)}`}>
                    {order.status}
                  </span>
                </div>
                <div className="space-y-3 mb-4 border-t border-b border-outline-variant/10 py-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.imageSrc}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <p className="body-md text-on-surface font-medium">{item.name}</p>
                        <p className="label-sm text-on-surface-variant">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="body-md text-on-surface font-semibold">
                        ₱{item.price.toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-dashed border-outline-variant/15 space-y-2 mt-2">
                  <div className="flex justify-end items-center gap-4 text-xs text-on-surface-variant font-medium">
                    <span>Subtotal: ₱{order.subtotal.toFixed(2)}</span>
                    <span>Delivery: ₱{order.deliveryFee.toFixed(2)}</span>
                    <span>Tax (12%): ₱{order.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="label-sm text-primary font-bold flex items-center gap-1.5 hover:underline">
                      <i className="fa-solid fa-location-dot"></i>
                      Track order status
                    </span>
                    <div className="text-right">
                      <span className="label-sm text-on-surface-variant mr-2">Total</span>
                      <span className="headline-sm text-primary font-bold">₱{order.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Historic Static Orders (Fallback) */}
        <h2 className="label-lg text-on-surface-variant font-bold uppercase tracking-wider mb-4 mt-6">Order History</h2>

        <div className="card p-5 mb-4 hover:shadow-sm transition-all duration-200">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="label-lg text-on-surface-variant">
                Order #FT-2024-001
              </p>
              <p className="body-md text-on-surface font-semibold">Artisan Crust Pizzeria</p>
            </div>
            <span className="bg-green-100 text-green-800 border border-green-200 px-3 py-1 rounded-full label-sm font-semibold">
              Delivered
            </span>
          </div>
          <div className="space-y-3 mb-4">
            {ORDER_ITEMS.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <p className="body-md text-on-surface">{item.name}</p>
                  <p className="label-sm text-on-surface-variant">
                    Qty: {item.qty}
                  </p>
                </div>
                <p className="body-md text-on-surface font-semibold">
                  {item.price}
                </p>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-dashed border-outline-variant/15 space-y-2 mt-2">
            <div className="flex justify-end items-center gap-4 text-xs text-on-surface-variant font-medium">
              <span>Subtotal: ₱486.60</span>
              <span>Delivery: ₱25.00</span>
              <span>Tax (12%): ₱58.40</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="label-sm text-green-700 font-semibold flex items-center gap-1.5">
                <i className="fa-solid fa-circle-check"></i>
                Order Completed
              </span>
              <div className="text-right">
                <span className="label-sm text-on-surface-variant mr-2">Total</span>
                <span className="headline-sm text-primary font-bold">₱570.00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-5 hover:shadow-sm transition-all duration-200">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="label-lg text-on-surface-variant">
                Order #FT-2024-002
              </p>
              <p className="body-md text-on-surface font-semibold">The Green Bowl</p>
            </div>
            <span className="bg-blue-100 text-blue-800 border border-blue-200 px-3 py-1 rounded-full label-sm font-semibold">
              On the way
            </span>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop"
              alt="Mediterranean Bowl"
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="flex-1">
              <p className="body-md text-on-surface">Mediterranean Bowl</p>
              <p className="label-sm text-on-surface-variant">Qty: 1</p>
            </div>
            <p className="body-md text-on-surface font-semibold">₱320.00</p>
          </div>
          <div className="pt-3 border-t border-dashed border-outline-variant/15 space-y-2 mt-2">
            <div className="flex justify-end items-center gap-4 text-xs text-on-surface-variant font-medium">
              <span>Subtotal: ₱320.00</span>
              <span>Delivery: ₱25.00</span>
              <span>Tax (12%): ₱38.40</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="label-sm text-primary font-semibold flex items-center gap-1.5">
                <i className="fa-solid fa-truck-ramp-box"></i>
                Arriving in 15 min
              </span>
              <div className="text-right">
                <span className="label-sm text-on-surface-variant mr-2">Total</span>
                <span className="headline-sm text-primary font-bold">₱383.40</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
