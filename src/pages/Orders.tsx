import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { ORDER_ITEMS } from "../lib/images";

export default function Orders() {
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/home" />
      <main className="pb-28 px-6 pt-4">
        <h1 className="headline-lg text-on-surface mb-6">My Orders</h1>

        <div className="card p-5 mb-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="label-lg text-on-surface-variant">
                Order #FT-2024-001
              </p>
              <p className="body-md text-on-surface">Artisan Crust Pizzeria</p>
            </div>
            <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-lg label-sm">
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
          <div className="flex justify-between items-center pt-4 border-t border-outline-variant/20">
            <p className="label-lg text-on-surface-variant">Total</p>
            <p className="headline-sm text-primary font-bold">₱570.00</p>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="label-lg text-on-surface-variant">
                Order #FT-2024-002
              </p>
              <p className="body-md text-on-surface">The Green Bowl</p>
            </div>
            <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-lg label-sm">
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
          <div className="flex justify-between items-center pt-4 border-t border-outline-variant/20">
            <p className="label-lg text-on-surface-variant">
              Estimated arrival
            </p>
            <p className="body-md text-primary font-semibold">15 min</p>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
