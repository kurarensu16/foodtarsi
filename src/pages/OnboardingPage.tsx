import { Link } from "react-router-dom";

export default function OnboardingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-between px-6 py-16">
      <section className="flex flex-col items-center justify-center w-full mt-16">
        <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 bg-primary-fixed opacity-20 rounded-full blur-3xl"></div>
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <img
              src="/logo.png"
              alt="FoodTarsi"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
        <h1 className="headline-lg text-on-surface text-center mb-2">FoodTarsi</h1>
        <p className="body-lg text-on-surface-variant text-center max-w-[280px]">
          Spot your cravings, delivered fast
        </p>
      </section>
      <section className="w-full space-y-4 flex flex-col max-w-sm">
        <Link to="/register" className="btn-primary">
          Get Started
        </Link>
        <Link to="/login" className="btn-secondary">
          Log In
        </Link>
        <div className="pt-4">
          <p className="text-center label-sm text-outline">
            By continuing, you agree to our{" "}
            <span className="underline text-primary">Terms</span>
          </p>
        </div>
      </section>
    </main>
  );
}
