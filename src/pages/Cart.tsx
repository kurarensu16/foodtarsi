"use client";

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const handleCheckout = () => {
    if (cart.items.length > 0) {
      navigate('/checkout');
    }
  };

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-background text-on-surface flex flex-col">
        <Header showBackButton backHref="/home" />
        <main className="flex-grow flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="relative mb-8 flex justify-center">
            <div className="absolute inset-0 bg-primary-fixed/20 blur-3xl rounded-full scale-75"></div>
            <img
              src="/logo.png"
              alt="FoodTarsi Mascot"
              className="relative z-10 w-64 h-64 object-contain"
            />
          </div>
          <div className="max-w-md mx-auto mb-8">
            <h2 className="headline-md text-on-surface mb-4">
              Your cart is hungry!
            </h2>
            <p className="body-md text-on-surface-variant">
              Looks like you haven&apos;t added anything yet.
            </p>
          </div>
          <Link to="/home" className="btn-primary">
            <i className="fa-solid fa-utensils"></i>
            Browse restaurants
          </Link>
          <section className="mt-16 w-full max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="card p-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-secondary-fixed/30 flex items-center justify-center">
                  <i className="fa-solid fa-fire text-secondary"></i>
                </div>
                <div>
                  <p className="label-lg text-on-surface">Trending Now</p>
                  <p className="body-md text-on-surface-variant">
                    Check out what&apos;s hot in your area.
                  </p>
                </div>
              </div>
              <div className="card p-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-primary-fixed/30 flex items-center justify-center">
                  <i className="fa-solid fa-leaf text-primary"></i>
                </div>
                <div>
                  <p className="label-lg text-on-surface">Fresh Pick</p>
                  <p className="body-md text-on-surface-variant">
                    Sustainable farms nearby.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col">
      <Header showBackButton backHref="/home" />
      
      <main className="flex-grow px-6 pt-8 pb-40">
        <div className="max-w-4xl mx-auto">
          <h1 className="headline-lg text-on-surface mb-6">Your Cart</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.items.map((item) => (
                <div key={item.id} className="card p-4 flex gap-4 items-start">
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.imageSrc}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-grow flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="label-lg text-on-surface">{item.name}</h3>
                        <p className="label-sm text-on-surface-variant">{item.restaurant}</p>
                        {item.size && (
                          <p className="label-sm text-on-surface-variant">Size: {item.size}</p>
                        )}
                        {item.customizations && item.customizations.length > 0 && (
                          <p className="label-sm text-on-surface-variant">
                            {item.customizations.join(", ")}
                          </p>
                        )}
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-error hover:bg-error-container/10 p-1 rounded transition-colors"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                    <p className="headline-sm text-primary font-semibold">₱{item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-3 bg-surface-container rounded-full px-3 py-1">
                      <button 
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center text-primary hover:bg-surface-container-highest rounded-full transition-colors"
                      >
                        <i className="fa-solid fa-minus"></i>
                      </button>
                      <span className="label-lg text-on-surface w-8 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center text-primary hover:bg-surface-container-highest rounded-full transition-colors"
                      >
                        <i className="fa-solid fa-plus"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="card p-6 sticky top-24">
                <h2 className="label-lg text-on-surface font-semibold mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-6">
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
                  <div className="border-t border-outline-variant/50 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="headline-md text-on-surface font-bold">Total</span>
                      <span className="headline-md text-primary font-bold">₱{cart.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleCheckout}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-cart-shopping"></i>
                    <span>Proceed to Checkout • ₱{cart.total.toFixed(2)}</span>
                  </button>
                  
                  <button
                    onClick={clearCart}
                    className="w-full px-4 py-2 rounded-xl label-lg text-error hover:bg-error-container/10 transition-colors"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile-Only Sticky Bottom Summary Bar */}
      <div className="fixed bottom-16 left-0 right-0 bg-surface/95 backdrop-blur-lg border-t border-outline-variant/30 px-6 py-3 shadow-lg z-30 lg:hidden flex justify-between items-center">
        <div>
          <p className="label-sm text-on-surface-variant">Estimated Total</p>
          <p className="headline-md text-primary font-bold">₱{cart.total.toFixed(2)}</p>
          <p className="text-[10px] text-on-surface-variant">Incl. ₱{cart.deliveryFee.toFixed(2)} delivery & tax</p>
        </div>
        <button
          onClick={handleCheckout}
          className="btn-primary py-2.5 px-5 text-sm flex items-center gap-1.5"
        >
          <span>Checkout</span>
          <i className="fa-solid fa-chevron-right text-xs"></i>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
