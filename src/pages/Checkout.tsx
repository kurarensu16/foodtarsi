"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { notify } from "../utils/notifications";

interface Address {
  id: string;
  label: string;
  street: string;
  isDefault: boolean;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'cash' | 'ewallet';
  label: string;
  last4?: string;
  icon: string;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  
  const [selectedAddress, setSelectedAddress] = useState<string>("1");
  const [selectedPayment, setSelectedPayment] = useState<string>("1");
  const [orderNotes, setOrderNotes] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const iconMap: Record<string, string> = {
    home: "fa-house",
    business: "fa-building",
    credit_card: "fa-credit-card",
    payments: "fa-money-bill-wave",
    account_balance_wallet: "fa-wallet",
  };

  const faIcon = (materialName: string) => iconMap[materialName] || "fa-circle";

  // Mock data
  const addresses: Address[] = [
    {
      id: "1",
      label: "Home",
      street: "123 Main St, Apt 4B, Manila, Philippines 1000",
      isDefault: true
    },
    {
      id: "2", 
      label: "Office",
      street: "456 Business Ave, Floor 12, Makati, Philippines 1200",
      isDefault: false
    }
  ];

  const paymentMethods: PaymentMethod[] = [
    {
      id: "1",
      type: "card",
      label: "Visa ending in 4242",
      last4: "4242",
      icon: "credit_card"
    },
    {
      id: "2",
      type: "cash", 
      label: "Cash on Delivery",
      icon: "payments"
    },
    {
      id: "3",
      type: "ewallet",
      label: "GCash",
      icon: "account_balance_wallet"
    }
  ];

  const handlePlaceOrder = async () => {
    if (cart.items.length === 0) return;
    
    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      // Create order object
      const order = {
        id: Date.now().toString(),
        items: cart.items,
        subtotal: cart.subtotal,
        deliveryFee: cart.deliveryFee,
        tax: cart.tax,
        total: cart.total,
        address: addresses.find(a => a.id === selectedAddress),
        paymentMethod: paymentMethods.find(p => p.id === selectedPayment),
        notes: orderNotes,
        status: "pending",
        timestamp: new Date().toISOString(),
        estimatedDelivery: "30-45 minutes"
      };
      
      // Save order to localStorage
      const existingOrders = JSON.parse(localStorage.getItem('foodtarsi_orders') || '[]');
      localStorage.setItem('foodtarsi_orders', JSON.stringify([order, ...existingOrders]));
      
      // Show success toast
      notify.success('Order placed successfully! 🎉');
      
      // Clear cart and navigate to success
      clearCart();
      navigate('/success/' + order.id);
    }, 2000);
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-background text-on-surface flex items-center justify-center">
        <div className="text-center">
          <i className="fa-solid fa-cart-shopping text-6xl text-outline mb-4"></i>
          <h1 className="headline-lg text-on-surface mb-4">Your cart is empty</h1>
          <p className="body-md text-on-surface-variant mb-6">
            Add some delicious items to get started!
          </p>
          <button onClick={() => navigate('/home')} className="btn-primary">
            <i className="fa-solid fa-utensils"></i>
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/cart" />
      
      <main className="px-6 py-4 pb-40">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="headline-lg text-on-surface mb-6">Checkout</h1>
          
          {/* Delivery Address */}
          <section>
            <h2 className="headline-md text-on-surface mb-4">Delivery Address</h2>
            <div className="space-y-3">
              {addresses.map((address) => (
                <label key={address.id} className="card p-4 cursor-pointer hover:shadow-md transition-all">
                  <input
                    type="radio"
                    name="address"
                    value={address.id}
                    checked={selectedAddress === address.id}
                    onChange={(e) => setSelectedAddress(e.target.value)}
                    className="sr-only"
                  />
                  <div className="flex items-start gap-3">
                    <i className={`fa-solid ${faIcon(address.isDefault ? "home" : "business")} text-primary mt-1`}></i>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="label-lg text-on-surface font-medium">{address.label}</p>
                        {address.isDefault && (
                          <span className="bg-primary-container text-on-primary-container px-2 py-0.5 rounded label-sm">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="body-md text-on-surface-variant">{address.street}</p>
                    </div>
                  </div>
                </label>
              ))}
              
              <button className="w-full text-center text-primary label-lg hover:underline mt-2">
                <i className="fa-solid fa-plus align-middle mr-2"></i>
                Add New Address
              </button>
            </div>
          </section>

          {/* Order Summary */}
          <section>
            <h2 className="headline-md text-on-surface mb-4">Order Summary</h2>
            <div className="card p-4 space-y-4">
              {cart.items.map((item) => (
                <div key={item.id} className="flex gap-3 pb-3 border-b border-outline-variant/20 last:border-0">
                  <img
                    src={item.imageSrc}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="label-lg text-on-surface">{item.name}</h3>
                        <p className="label-sm text-on-surface-variant">{item.restaurant}</p>
                        {item.size && (
                          <p className="label-sm text-on-surface-variant">Size: {item.size}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="label-lg text-on-surface">₱{item.price.toFixed(2)}</p>
                        <p className="label-sm text-on-surface-variant">x{item.quantity}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Price Breakdown */}
              <div className="border-t border-outline-variant/50 pt-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="label-md text-on-surface-variant">Subtotal</span>
                  <span className="label-md text-on-surface">₱{cart.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="label-md text-on-surface-variant">Delivery Fee</span>
                  <span className="label-md text-on-surface">₱{cart.deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="label-md text-on-surface-variant">Tax (12%)</span>
                  <span className="label-md text-on-surface">₱{cart.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="headline-md text-on-surface font-bold">Total</span>
                  <span className="headline-md text-primary font-bold">₱{cart.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Payment Method */}
          <section>
            <h2 className="headline-md text-on-surface mb-4">Payment Method</h2>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <label key={method.id} className="card p-4 cursor-pointer hover:shadow-md transition-all">
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={selectedPayment === method.id}
                    onChange={(e) => setSelectedPayment(e.target.value)}
                    className="sr-only"
                  />
                  <div className="flex items-center gap-3">
                    <i className={`fa-solid ${faIcon(method.icon)} text-primary`}></i>
                    <div>
                      <p className="label-lg text-on-surface font-medium">{method.label}</p>
                      {method.type === 'card' && method.last4 && (
                        <p className="label-sm text-on-surface-variant">••••• {method.last4}</p>
                      )}
                    </div>
                  </div>
                </label>
              ))}
              
              <button className="w-full text-center text-primary label-lg hover:underline mt-2">
                <i className="fa-solid fa-plus align-middle mr-2"></i>
                Add Payment Method
              </button>
            </div>
          </section>

          {/* Order Notes */}
          <section>
            <h2 className="headline-md text-on-surface mb-4">Order Notes</h2>
            <div className="card p-4">
              <textarea
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Add special instructions (e.g., extra napkins, no onions, etc.)"
                className="input-field h-24 resize-none"
                maxLength={200}
              />
              <p className="label-sm text-on-surface-variant text-right mt-1">
                {orderNotes.length}/200
              </p>
            </div>
          </section>

          {/* Place Order Button */}
          <div className="sticky bottom-20 bg-surface/95 backdrop-blur-lg p-4 rounded-2xl shadow-lg border border-outline-variant/20">
            <button
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              className={`btn-primary w-full flex items-center justify-center gap-2 ${
                isProcessing ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isProcessing ? (
                <>
                  <i className="fa-solid fa-rotate animate-spin"></i>
                  <span>Processing Order...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-cart-shopping"></i>
                  <span>Place Order • ₱{cart.total.toFixed(2)}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
