"use client";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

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

export default function Success() {
  const navigate = useNavigate();
  const params = useParams();
  const orderId = params.id || Date.now().toString();
  
  const [order, setOrder] = useState<Order | null>(null);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    // Load order from localStorage
    try {
      const orders = JSON.parse(sessionStorage.getItem('foodtarsi_orders') || '[]');
      const currentOrder = orders.find((o: Order) => o.id === orderId);
      
      if (currentOrder) {
        setOrder(currentOrder);
      } else {
        // Create a mock order if none found
        const mockOrder: Order = {
          id: orderId,
          items: [
            {
              id: "1",
              name: "Margherita Pizza",
              price: 420,
              quantity: 1,
              imageSrc: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=200&h=200&fit=crop",
              restaurant: "Artisan Crust Pizzeria"
            }
          ],
          subtotal: 420,
          deliveryFee: 25,
          tax: 50.40,
          total: 495.40,
          address: "123 Main St, Manila, Philippines",
          paymentMethod: "Visa ending in 4242",
          status: "pending",
          timestamp: new Date().toISOString(),
          estimatedDelivery: "30-45 minutes"
        };
        setOrder(mockOrder);
      }
    } catch (error) {
      console.error('Failed to load order:', error);
    }
  }, [orderId]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      navigate('/tracking/' + orderId);
    }
  }, [countdown, navigate]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-warning';
      case 'preparing': return 'text-info';
      case 'ready': return 'text-success';
      case 'delivering': return 'text-primary';
      case 'delivered': return 'text-success';
      default: return 'text-on-surface-variant';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return 'fa-clock';
      case 'preparing': return 'fa-utensils';
      case 'ready': return 'fa-check-circle';
      case 'delivering': return 'fa-motorcycle';
      case 'delivered': return 'fa-circle-check';
      default: return 'fa-circle-question';
    }
  };

  if (!order) {
    return (
      <div className="min-h-screen bg-background text-on-surface flex items-center justify-center">
        <div className="text-center">
          <i className="fa-solid fa-circle-exclamation text-6xl text-outline mb-4"></i>
          <h1 className="headline-lg text-on-surface mb-4">Order Not Found</h1>
          <button onClick={() => navigate('/home')} className="btn-primary">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/home" />
      
      <main className="px-6 py-8 pb-40">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-primary-fixed/20 blur-3xl rounded-full scale-75"></div>
              <div className="relative z-10 w-24 h-24 bg-primary-container rounded-full flex items-center justify-center">
                <i className="fa-solid fa-check text-on-primary-container text-5xl"></i>
              </div>
            </div>
            
            <h1 className="headline-lg text-on-surface mb-2">Order Confirmed!</h1>
            <p className="body-lg text-on-surface-variant max-w-md">
              Your order has been placed successfully. Get ready for a delicious meal!
            </p>
            
            {countdown > 0 && (
              <p className="body-md text-on-surface-variant mt-4">
                Redirecting to tracking in {countdown} seconds...
              </p>
            )}
          </div>

          {/* Order Details */}
          <div className="card p-6 mb-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="headline-md text-on-surface mb-2">Order Details</h2>
                <p className="label-lg text-on-surface-variant">Order #{order.id}</p>
                <p className="body-md text-on-surface-variant">
                  Placed on {new Date(order.timestamp).toLocaleDateString()}
                </p>
              </div>
              <div className={`px-4 py-2 rounded-lg ${getStatusColor(order.status)}`}>
                <i className={`fa-solid ${getStatusIcon(order.status)} mr-2`}></i>
                <span className="label-lg font-medium capitalize">{order.status}</span>
              </div>
            </div>

            {/* Order Items */}
            <div className="space-y-4 mb-6">
              <h3 className="label-lg text-on-surface font-semibold mb-3">Items</h3>
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 pb-4 border-b border-outline-variant/20 last:border-0">
                  <img
                    src={item.imageSrc}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h4 className="label-lg text-on-surface">{item.name}</h4>
                    <p className="label-sm text-on-surface-variant">{item.restaurant}</p>
                    <p className="body-sm text-on-surface-variant">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="label-lg text-on-surface">₱{item.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery & Payment Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="label-lg text-on-surface font-semibold mb-3">Delivery Address</h3>
                <div className="bg-surface-container-high p-4 rounded-lg">
                  <p className="body-md text-on-surface">{order.address}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <h3 className="label-lg text-on-surface font-semibold mb-3">Payment Method</h3>
                <div className="bg-surface-container-high p-4 rounded-lg">
                  <p className="body-md text-on-surface">{order.paymentMethod}</p>
                </div>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="border-t border-outline-variant/50 pt-4">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="label-md text-on-surface-variant">Subtotal</span>
                  <span className="label-md text-on-surface">₱{order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="label-md text-on-surface-variant">Delivery Fee</span>
                  <span className="label-md text-on-surface">₱{order.deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="label-md text-on-surface-variant">Tax</span>
                  <span className="label-md text-on-surface">₱{order.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="headline-md text-on-surface font-bold">Total</span>
                  <span className="headline-md text-primary font-bold">₱{order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/tracking/' + orderId)}
              className="btn-primary flex-1"
            >
              <i className="fa-solid fa-location-dot"></i>
              Track Order
            </button>
            <button
              onClick={() => navigate('/home')}
              className="px-6 py-3 rounded-xl label-lg text-primary hover:bg-primary-container/10 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
