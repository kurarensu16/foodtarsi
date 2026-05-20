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
  
  // Dynamic addresses state with sessionStorage backing
  const [addressList, setAddressList] = useState<Address[]>(() => {
    try {
      const saved = sessionStorage.getItem('foodtarsi_custom_addresses');
      const custom = saved ? JSON.parse(saved) : [];
      return [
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
        },
        ...custom
      ];
    } catch {
      return [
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
    }
  });

  // Dynamic payment methods state with sessionStorage backing
  const [paymentList, setPaymentList] = useState<PaymentMethod[]>(() => {
    try {
      const saved = sessionStorage.getItem('foodtarsi_custom_payments');
      const custom = saved ? JSON.parse(saved) : [];
      return [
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
        },
        ...custom
      ];
    } catch {
      return [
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
    }
  });

  const [selectedAddress, setSelectedAddress] = useState<string>("1");
  const [selectedPayment, setSelectedPayment] = useState<string>("1");
  const [orderNotes, setOrderNotes] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Address creation modal state
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddressLabel, setNewAddressLabel] = useState("");
  const [newAddressStreet, setNewAddressStreet] = useState("");

  // Payment creation modal state
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [newPaymentLabel, setNewPaymentLabel] = useState("");
  const [newPaymentType, setNewPaymentType] = useState<'card' | 'cash' | 'ewallet'>("card");
  const [newPaymentLast4, setNewPaymentLast4] = useState("");

  const iconMap: Record<string, string> = {
    home: "fa-house",
    business: "fa-building",
    credit_card: "fa-credit-card",
    payments: "fa-money-bill-wave",
    account_balance_wallet: "fa-wallet",
  };

  const faIcon = (materialName: string) => iconMap[materialName] || "fa-circle";

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddressLabel.trim() || !newAddressStreet.trim()) {
      notify.error("Please fill out all address fields");
      return;
    }
    const newAddr: Address = {
      id: Date.now().toString(),
      label: newAddressLabel.trim(),
      street: newAddressStreet.trim(),
      isDefault: false
    };
    const updated = [...addressList, newAddr];
    setAddressList(updated);
    
    try {
      const saved = sessionStorage.getItem('foodtarsi_custom_addresses');
      const custom = saved ? JSON.parse(saved) : [];
      sessionStorage.setItem('foodtarsi_custom_addresses', JSON.stringify([...custom, newAddr]));
    } catch (err) {
      console.error(err);
    }

    setSelectedAddress(newAddr.id);
    setShowAddressModal(false);
    setNewAddressLabel("");
    setNewAddressStreet("");
    notify.success("New address added successfully! 📍");
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPaymentLabel.trim()) {
      notify.error("Please enter a payment label");
      return;
    }
    const newPay: PaymentMethod = {
      id: Date.now().toString(),
      type: newPaymentType,
      label: newPaymentLabel.trim(),
      last4: newPaymentType === 'card' ? newPaymentLast4.trim() || "8888" : undefined,
      icon: newPaymentType === 'card' ? 'credit_card' : newPaymentType === 'ewallet' ? 'account_balance_wallet' : 'payments'
    };
    const updated = [...paymentList, newPay];
    setPaymentList(updated);

    try {
      const saved = sessionStorage.getItem('foodtarsi_custom_payments');
      const custom = saved ? JSON.parse(saved) : [];
      sessionStorage.setItem('foodtarsi_custom_payments', JSON.stringify([...custom, newPay]));
    } catch (err) {
      console.error(err);
    }

    setSelectedPayment(newPay.id);
    setShowPaymentModal(false);
    setNewPaymentLabel("");
    setNewPaymentLast4("");
    notify.success("New payment method added! 💳");
  };

  const handlePlaceOrder = async () => {
    if (cart.items.length === 0) return;
    
    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      const activeAddress = addressList.find(a => a.id === selectedAddress);
      const activePayment = paymentList.find(p => p.id === selectedPayment);

      // Create order object with strings instead of nested objects to prevent Success/Tracking crashes!
      const order = {
        id: Date.now().toString(),
        items: cart.items,
        subtotal: cart.subtotal,
        deliveryFee: cart.deliveryFee,
        tax: cart.tax,
        total: cart.total,
        address: activeAddress ? activeAddress.street : "123 Campus Lane, Manila",
        paymentMethod: activePayment ? activePayment.label : "Cash on Delivery",
        notes: orderNotes,
        status: "pending",
        timestamp: new Date().toISOString(),
        estimatedDelivery: "30-45 minutes"
      };
      
      // Save order to sessionStorage
      try {
        const existingOrders = JSON.parse(sessionStorage.getItem('foodtarsi_orders') || '[]');
        sessionStorage.setItem('foodtarsi_orders', JSON.stringify([order, ...existingOrders]));
      } catch (err) {
        console.error(err);
      }
      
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
              {addressList.map((address) => (
                <label key={address.id} className="card p-4 cursor-pointer hover:shadow-md transition-all flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <input
                      type="radio"
                      name="address"
                      value={address.id}
                      checked={selectedAddress === address.id}
                      onChange={(e) => setSelectedAddress(e.target.value)}
                      className="mt-1 accent-primary cursor-pointer w-5 h-5 flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <i className={`fa-solid ${faIcon(address.isDefault ? "home" : "business")} text-primary`}></i>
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
              
              <button 
                type="button"
                onClick={() => setShowAddressModal(true)}
                className="w-full text-center text-primary label-lg hover:underline mt-2 flex items-center justify-center gap-2 cursor-pointer py-3 rounded-xl border border-dashed border-primary/35 hover:bg-primary/5 transition-all"
              >
                <i className="fa-solid fa-plus"></i>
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
              {paymentList.map((method) => (
                <label key={method.id} className="card p-4 cursor-pointer hover:shadow-md transition-all flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={selectedPayment === method.id}
                      onChange={(e) => setSelectedPayment(e.target.value)}
                      className="accent-primary cursor-pointer w-5 h-5 flex-shrink-0"
                    />
                    <div className="flex items-center gap-3">
                      <i className={`fa-solid ${faIcon(method.icon)} text-primary text-xl`}></i>
                      <div>
                        <p className="label-lg text-on-surface font-medium">{method.label}</p>
                        {method.type === 'card' && method.last4 && (
                          <p className="label-sm text-on-surface-variant">••••• {method.last4}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </label>
              ))}
              
              <button 
                type="button"
                onClick={() => setShowPaymentModal(true)}
                className="w-full text-center text-primary label-lg hover:underline mt-2 flex items-center justify-center gap-2 cursor-pointer py-3 rounded-xl border border-dashed border-primary/35 hover:bg-primary/5 transition-all"
              >
                <i className="fa-solid fa-plus"></i>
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
          <div className="sticky bottom-20 bg-surface/95 backdrop-blur-lg p-4 rounded-2xl shadow-lg border border-outline-variant/20 z-10">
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

      {/* Glassmorphism Interactive Modals */}
      {showAddressModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-outline-variant/30 animate-scale-up">
            <div className="bg-primary/10 px-6 py-4 flex justify-between items-center border-b border-primary/20">
              <h3 className="headline-md text-primary font-bold">Add Address</h3>
              <button 
                type="button" 
                onClick={() => setShowAddressModal(false)}
                className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-all"
              >
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>
            <form onSubmit={handleAddAddress} className="p-6 space-y-4">
              <div>
                <label className="label-lg text-on-surface-variant block mb-2 font-semibold">Address Label</label>
                <input
                  type="text"
                  placeholder="e.g. Campus Dorm, My Apartment"
                  value={newAddressLabel}
                  onChange={(e) => setNewAddressLabel(e.target.value)}
                  className="input-field w-full focus:ring-2 focus:ring-primary focus:border-primary"
                  required
                />
              </div>
              <div>
                <label className="label-lg text-on-surface-variant block mb-2 font-semibold">Street & Room Details</label>
                <textarea
                  placeholder="e.g. Unit 302, DYCI Dormitory building, Bocaue, Bulacan"
                  value={newAddressStreet}
                  onChange={(e) => setNewAddressStreet(e.target.value)}
                  className="input-field w-full h-24 resize-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddressModal(false)}
                  className="btn-secondary flex-1 py-3 text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1 py-3 text-center"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-outline-variant/30 animate-scale-up">
            <div className="bg-primary/10 px-6 py-4 flex justify-between items-center border-b border-primary/20">
              <h3 className="headline-md text-primary font-bold">Add Payment Method</h3>
              <button 
                type="button" 
                onClick={() => setShowPaymentModal(false)}
                className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-all"
              >
                <i className="fa-solid fa-xmark text-xl"></i>
              </button>
            </div>
            <form onSubmit={handleAddPayment} className="p-6 space-y-4">
              <div>
                <label className="label-lg text-on-surface-variant block mb-2 font-semibold">Method Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['card', 'cash', 'ewallet'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setNewPaymentType(type)}
                      className={`py-2 px-3 rounded-xl label-lg border transition-all text-center capitalize ${
                        newPaymentType === type 
                          ? "bg-primary/10 border-primary text-primary font-bold" 
                          : "border-outline-variant hover:bg-surface-container-high text-on-surface-variant"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label-lg text-on-surface-variant block mb-2 font-semibold">Method Label / Description</label>
                <input
                  type="text"
                  placeholder={newPaymentType === 'card' ? "e.g. Visa Platinum" : newPaymentType === 'ewallet' ? "e.g. GCash wallet" : "e.g. Cash payment"}
                  value={newPaymentLabel}
                  onChange={(e) => setNewPaymentLabel(e.target.value)}
                  className="input-field w-full"
                  required
                />
              </div>
              {newPaymentType === 'card' && (
                <div>
                  <label className="label-lg text-on-surface-variant block mb-2 font-semibold">Last 4 Digits</label>
                  <input
                    type="text"
                    maxLength={4}
                    placeholder="e.g. 5678"
                    value={newPaymentLast4}
                    onChange={(e) => setNewPaymentLast4(e.target.value.replace(/\D/g, ''))}
                    className="input-field w-full font-mono text-center"
                    required
                  />
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="btn-secondary flex-1 py-3 text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1 py-3 text-center"
                >
                  Save Method
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
