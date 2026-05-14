"use client";

import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { simulateOrderProgress } from "../utils/orderSimulation";
import type { OrderStatus } from "../utils/orderSimulation";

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
  status: OrderStatus;
  timestamp: string;
  estimatedDelivery: string;
  riderName?: string;
  riderPhone?: string;
}

export default function Tracking() {
  const navigate = useNavigate();
  const params = useParams();
  const orderId = params.id || Date.now().toString();
  
  const [order, setOrder] = useState<Order | null>(null);
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Load order from localStorage
    try {
      const orders = JSON.parse(localStorage.getItem('foodtarsi_orders') || '[]');
      const currentOrder = orders.find((o: Order) => o.id === orderId);
      
      if (currentOrder) {
        setOrder(currentOrder);
        
        const statusProgression = ['pending', 'preparing', 'ready', 'delivering', 'delivered'];
        const currentIndex = statusProgression.indexOf(currentOrder.status);
        setCurrentStatusIndex(currentIndex >= 0 ? currentIndex : 0);
        
        // Use simulation utility for live status updates
        if (currentOrder.status !== 'delivered') {
          cleanupRef.current = simulateOrderProgress(
            orderId,
            (_progress, newStatus) => {
              setOrder(prev => prev ? { ...prev, status: newStatus } : prev);
              const nextIndex = statusProgression.indexOf(newStatus);
              if (nextIndex >= 0) setCurrentStatusIndex(nextIndex);
            },
            5000
          );
        }
      }
    } catch (error) {
      console.error('Failed to load order:', error);
    }

    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
      }
    };
  }, [orderId]);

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

  
  const statusSteps = [
    { status: 'pending', icon: 'fa-clock', title: 'Order Placed', description: 'We received your order' },
    { status: 'preparing', icon: 'fa-utensils', title: 'Preparing', description: 'Restaurant is preparing your food' },
    { status: 'ready', icon: 'fa-check-circle', title: 'Ready for Pickup', description: 'Food is ready and waiting for rider' },
    { status: 'delivering', icon: 'fa-motorcycle', title: 'Out for Delivery', description: 'Rider is picking up your order' },
    { status: 'delivered', icon: 'fa-circle-check', title: 'Delivered', description: 'Order completed successfully' }
  ];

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
          {/* Order Header */}
          <div className="card p-6 mb-6">
            <div className="flex items-start gap-4 mb-4">
              <img
                src={order.items[0]?.imageSrc || "/logo.png"}
                alt={order.items[0]?.name || "Order"}
                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <h2 className="headline-lg text-on-surface mb-2">{order.items[0]?.restaurant || "Restaurant"}</h2>
                <p className="label-lg text-on-surface-variant">Order #{order.id}</p>
                <p className="body-md text-on-surface-variant">
                  Placed on {new Date(order.timestamp).toLocaleDateString()} at {new Date(order.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className={`px-4 py-2 rounded-lg ${getStatusColor(order.status)}`}>
                <i className={`fa-solid ${getStatusIcon(order.status)} mr-2`}></i>
                <span className="label-lg font-medium capitalize">{order.status}</span>
              </div>
              <div className="text-right">
                <p className="label-lg text-on-surface-variant">Est. Arrival</p>
                <p className="headline-md text-primary font-bold">{order.estimatedDelivery}</p>
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="card p-6 mb-6">
            <h3 className="label-lg text-on-surface font-semibold mb-4">Order Status</h3>
            <div className="space-y-4">
              {statusSteps.map((step) => {
                const isActive = statusSteps.findIndex(s => s.status === step.status) <= currentStatusIndex;
                const isCompleted = statusSteps.findIndex(s => s.status === step.status) < currentStatusIndex;
                
                return (
                  <div key={step.status} className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isActive ? 'bg-primary text-on-primary' : 
                      isCompleted ? 'bg-success text-on-success' : 
                      'bg-surface-container-high text-on-surface-variant'
                    }`}>
                      <i className={`fa-solid ${step.icon} text-lg`}></i>
                    </div>
                    <div className="flex-1">
                      <p className={`label-lg font-medium ${isActive ? 'text-primary' : isCompleted ? 'text-success' : 'text-on-surface-variant'}`}>
                        {step.title}
                      </p>
                      <p className="body-md text-on-surface-variant">
                        {step.description}
                      </p>
                    </div>
                    {isActive && (
                      <div className="animate-pulse">
                        <i className="fa-solid fa-ellipsis text-primary"></i>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Items */}
          <div className="card p-6 mb-6">
            <h3 className="label-lg text-on-surface font-semibold mb-4">Order Items</h3>
            <div className="space-y-4">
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
                    <div className="flex justify-between items-center">
                      <p className="body-md text-on-surface-variant">Qty: {item.quantity}</p>
                      <p className="body-md text-on-surface-variant">₱{item.price.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Info */}
          {order.status === 'delivering' && (
            <div className="card p-6 mb-6">
              <h3 className="label-lg text-on-surface font-semibold mb-4">Delivery Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center">
                      <i className="fa-solid fa-motorcycle text-primary"></i>
                    </div>
                    <div>
                      <p className="label-lg text-on-surface">Rider</p>
                      <p className="body-md text-on-surface-variant font-medium">Juan Dela Cruz</p>
                      <p className="label-sm text-on-surface-variant">+63 912 3456</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <i className="fa-solid fa-motorcycle text-primary"></i>
                      <div>
                        <p className="label-lg text-on-surface">Vehicle</p>
                        <p className="body-md text-on-surface-variant">Honda Click</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <i className="fa-solid fa-clock text-primary"></i>
                      <div>
                        <p className="label-lg text-on-surface">Est. Arrival</p>
                        <p className="body-md text-on-surface-variant font-medium">{order.estimatedDelivery}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/orders')}
              className="btn-primary flex-1"
            >
              <i className="fa-solid fa-receipt"></i>
              View All Orders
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
