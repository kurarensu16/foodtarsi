import { useState } from "react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

const notificationGroups = [
  {
    title: "Order Updates",
    icon: "fa-bag-shopping",
    toggles: [
      { id: "order_status", label: "Order Status", description: "Get notified when your order status changes", icon: "fa-clock" },
      { id: "delivery_tracking", label: "Delivery Tracking", description: "Real-time updates on your delivery", icon: "fa-location-dot" },
      { id: "promotions", label: "Promotions & Deals", description: "Special offers and discounts", icon: "fa-tag" },
    ],
  },
  {
    title: "Account",
    icon: "fa-user-gear",
    toggles: [
      { id: "security", label: "Security Alerts", description: "Important security notifications", icon: "fa-shield" },
      { id: "account_updates", label: "Account Updates", description: "Changes to your account", icon: "fa-bell" },
    ],
  },
];

export default function Notifications() {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    order_status: true,
    delivery_tracking: true,
    promotions: false,
    security: true,
    account_updates: true,
  });

  const handleToggle = (id: string) => {
    setToggles({ ...toggles, [id]: !toggles[id] });
  };

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/profile" showFavorites={false} />
      <main className="pb-28 px-6 pt-4">
        <h1 className="headline-md text-on-surface mb-6">Notifications</h1>

        <div className="card p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                <i className="fa-solid fa-bell text-primary"></i>
              </div>
              <div>
                <p className="body-md text-on-surface font-semibold">
                  Push Notifications
                </p>
                <p className="label-sm text-on-surface-variant">
                  Receive notifications on your device
                </p>
              </div>
            </div>
            <button
              onClick={() => setPushEnabled(!pushEnabled)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                pushEnabled ? "bg-primary" : "bg-surface-container-high"
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                  pushEnabled ? "translate-x-7" : "translate-x-1"
                }`}
              ></div>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {notificationGroups.map((group) => (
            <div key={group.title}>
              <div className="flex items-center gap-2 mb-3">
                <i className={`fa-solid ${group.icon} text-primary`}></i>
                <h2 className="label-lg text-on-surface">{group.title}</h2>
              </div>
              <div className="space-y-2">
                {group.toggles.map((toggle) => (
                  <div
                    key={toggle.id}
                    className={`card p-4 flex items-center justify-between ${
                      !pushEnabled ? "opacity-50" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center">
                        <i className={`fa-solid ${toggle.icon} text-on-surface-variant text-sm`}></i>
                      </div>
                      <div>
                        <p className="body-md text-on-surface">{toggle.label}</p>
                        {toggle.description && (
                          <p className="label-sm text-on-surface-variant">
                            {toggle.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => pushEnabled && handleToggle(toggle.id)}
                      disabled={!pushEnabled}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        toggles[toggle.id] && pushEnabled
                          ? "bg-primary"
                          : "bg-surface-container-high"
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                          toggles[toggle.id] && pushEnabled
                            ? "translate-x-7"
                            : "translate-x-1"
                        }`}
                      ></div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-surface-container-low rounded-xl">
          <div className="flex items-start gap-3">
            <i className="fa-solid fa-circle-info text-primary mt-0.5"></i>
            <div>
              <p className="body-md text-on-surface font-semibold mb-1">
                About Notifications
              </p>
              <p className="label-sm text-on-surface-variant">
                You can change your notification preferences at any time.
                Some notifications are required for order updates and account security.
              </p>
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}