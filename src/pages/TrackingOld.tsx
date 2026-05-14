import Header from "../components/Header";

export default function Tracking() {
  const currentStep = 2;

  const steps = [
    { icon: "fa-check-circle", label: "Order Placed", time: "10:30 AM" },
    { icon: "fa-store", label: "Preparing", time: "10:35 AM" },
    { icon: "fa-motorcycle", label: "Out for Delivery", time: "11:00 AM" },
    { icon: "fa-house", label: "Delivered", time: "Est. 11:15 AM" },
  ];

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/home" showFavorites={false} />
      <main className="px-6 py-4 pb-28">
        <div className="card p-5 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <img
              src="https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=200&h=200&fit=crop"
              alt="Artisan Crust Pizzeria"
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h2 className="headline-md text-on-surface">Artisan Crust Pizzeria</h2>
              <p className="body-md text-on-surface-variant">Order #FT-2024-003</p>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="label-lg text-on-surface-variant">Estimated Arrival</p>
              <p className="headline-sm text-primary font-bold">11:15 AM</p>
            </div>
            <div className="text-right">
              <p className="label-lg text-on-surface-variant">Rider</p>
              <p className="body-md text-on-surface font-semibold">Juan Dela Cruz</p>
            </div>
          </div>
        </div>

        <div className="card p-5 mb-6">
          <h3 className="label-lg text-on-surface mb-4">Order Progress</h3>
          <div className="space-y-0">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index <= currentStep
                      ? "bg-primary-container text-on-primary-container"
                      : "bg-surface-container-high text-on-surface-variant"
                  }`}>
                    <i className={`fa-solid ${step.icon}`}></i>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-0.5 h-8 ${
                      index < currentStep
                        ? "bg-primary"
                        : "bg-surface-container-high"
                    }`}></div>
                  )}
                </div>
                <div className="flex-1 pb-6">
                  <p className={`label-lg ${index <= currentStep ? "text-on-surface" : "text-on-surface-variant"}`}>
                    {step.label}
                  </p>
                  <p className="body-md text-on-surface-variant">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="label-lg text-on-surface mb-4">Order Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="body-md text-on-surface-variant">Margherita Pizza</span>
              <span className="body-md text-on-surface">₱420.00</span>
            </div>
            <div className="flex justify-between">
              <span className="body-md text-on-surface-variant">Fresh Garden Salad</span>
              <span className="body-md text-on-surface">₱150.00</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-outline-variant/20">
              <span className="label-lg text-on-surface">Total</span>
              <span className="headline-sm text-primary font-bold">₱595.00</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
