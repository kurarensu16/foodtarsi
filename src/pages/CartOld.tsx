import { Link } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

export default function Cart() {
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
      <div className="h-24"></div>
    </div>
  );
}
