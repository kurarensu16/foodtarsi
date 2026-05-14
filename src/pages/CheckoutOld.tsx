import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function Checkout() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("card");

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/cart" />
      <main className="px-6 py-4 pb-32">
        <section className="mb-6">
          <h2 className="headline-md text-on-surface mb-4">Delivery Address</h2>
          <div className="card p-4">
            <div className="flex items-start gap-3">
              <i className="fa-solid fa-location-dot text-primary mt-1"></i>
              <div>
                <p className="label-lg text-on-surface">
                  Campus - Main Building
                </p>
                <p className="body-md text-on-surface-variant">
                  Room 101, Engineering Building
                </p>
                <button className="text-primary label-lg hover:underline mt-2">
                  Change address
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="headline-md text-on-surface mb-4">Order Summary</h2>
          <div className="card p-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=200&h=200&fit=crop"
                alt="Margherita Pizza"
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="body-md text-on-surface font-semibold">
                  Margherita Pizza
                </p>
                <p className="label-sm text-on-surface-variant">
                  Artisan Crust Pizzeria
                </p>
              </div>
              <p className="body-md text-on-surface">₱420.00</p>
            </div>
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop"
                alt="Fresh Garden Salad"
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="body-md text-on-surface font-semibold">
                  Fresh Garden Salad
                </p>
                <p className="label-sm text-on-surface-variant">
                  The Green Bowl
                </p>
              </div>
              <p className="body-md text-on-surface">₱150.00</p>
            </div>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="headline-md text-on-surface mb-4">Payment Method</h2>
          <div className="space-y-3">
            <button
              onClick={() => setPaymentMethod("card")}
              className={`card w-full p-4 flex items-center gap-3 cursor-pointer transition-all ${paymentMethod === "card" ? "border-primary border-2" : ""}`}
            >
              <i className="fa-solid fa-credit-card text-primary"></i>
              <div className="flex-1 text-left">
                <p className="body-md text-on-surface font-semibold">
                  Credit/Debit Card
                </p>
                <p className="label-sm text-on-surface-variant">
                  **** **** **** 4242
                </p>
              </div>
              {paymentMethod === "card" && (
                <i className="fa-solid fa-check-circle text-primary"></i>
              )}
            </button>
            <button
              onClick={() => setPaymentMethod("gcash")}
              className={`card w-full p-4 flex items-center gap-3 cursor-pointer transition-all ${paymentMethod === "gcash" ? "border-primary border-2" : ""}`}
            >
              <i className="fa-solid fa-wallet text-primary"></i>
              <div className="flex-1 text-left">
                <p className="body-md text-on-surface font-semibold">GCash</p>
                <p className="label-sm text-on-surface-variant">
                  Pay with GCash
                </p>
              </div>
              {paymentMethod === "gcash" && (
                <i className="fa-solid fa-check-circle text-primary"></i>
              )}
            </button>
            <button
              onClick={() => setPaymentMethod("cod")}
              className={`card w-full p-4 flex items-center gap-3 cursor-pointer transition-all ${paymentMethod === "cod" ? "border-primary border-2" : ""}`}
            >
              <i className="fa-solid fa-money-bill-wave text-primary"></i>
              <div className="flex-1 text-left">
                <p className="body-md text-on-surface font-semibold">
                  Cash on Delivery
                </p>
                <p className="label-sm text-on-surface-variant">
                  Pay when you receive
                </p>
              </div>
              {paymentMethod === "cod" && (
                <i className="fa-solid fa-check-circle text-primary"></i>
              )}
            </button>
          </div>
        </section>

        <section className="mb-6">
          <div className="card p-4 space-y-2">
            <div className="flex justify-between">
              <p className="body-md text-on-surface-variant">Subtotal</p>
              <p className="body-md text-on-surface">₱570.00</p>
            </div>
            <div className="flex justify-between">
              <p className="body-md text-on-surface-variant">Delivery Fee</p>
              <p className="body-md text-on-surface">₱25.00</p>
            </div>
            <div className="flex justify-between pt-2 border-t border-outline-variant/20">
              <p className="label-lg text-on-surface">Total</p>
              <p className="headline-sm text-primary font-bold">₱595.00</p>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-surface/95 backdrop-blur-lg border-t border-outline-variant/30">
        <button onClick={() => navigate("/success")} className="btn-primary">
          Place Order • ₱595.00
        </button>
      </div>
    </div>
  );
}
