import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          navigate("/tracking");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col items-center justify-center px-6">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary-fixed/30 blur-3xl rounded-full scale-75"></div>
        <div className="relative z-10 w-32 h-32 bg-primary-container rounded-full flex items-center justify-center">
          <i className="fa-solid fa-check-circle text-on-primary-container text-6xl"></i>
        </div>
      </div>

      <div className="text-center mb-8">
        <h1 className="headline-lg text-on-surface mb-2">Order Confirmed!</h1>
        <p className="body-lg text-on-surface-variant max-w-xs">
          Your order has been placed successfully. Get ready for a delicious
          meal!
        </p>
      </div>

      <div className="card p-6 w-full max-w-sm mb-8">
        <div className="flex justify-between items-center mb-4">
          <span className="label-lg text-on-surface-variant">Order Number</span>
          <span className="headline-sm text-primary font-bold">
            #FT-2024-003
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="label-lg text-on-surface-variant">
            Estimated Delivery
          </span>
          <span className="body-md text-on-surface font-semibold">
            25-35 min
          </span>
        </div>
      </div>

      <div className="w-full max-w-sm space-y-4">
        <button onClick={() => navigate("/tracking")} className="btn-primary">
          <i className="fa-solid fa-truck"></i>
          Track Order
        </button>
        <button onClick={() => navigate("/home")} className="btn-secondary">
          Back to Home
        </button>
      </div>

      <p className="body-md text-on-surface-variant mt-8">
        Redirecting to tracking in{" "}
        <span className="text-primary font-bold">{countdown}</span>...
      </p>
    </div>
  );
}
