import { useState } from "react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "How do I track my order?",
    answer: "You can track your order by going to the Orders tab in the app. You'll see real-time updates on your order status from preparation to delivery. You can also track your order from the confirmation page.",
  },
  {
    question: "How do I change my delivery address?",
    answer: "You can change your delivery address before placing your order. Simply tap on the delivery address section on the checkout page and select a saved address or add a new one. Once the order is placed, address changes may not be possible.",
  },
  {
    question: "What is the refund policy?",
    answer: "If there's an issue with your order (wrong items, missing items, or quality problems), you can request a refund within 24 hours of delivery. Go to your order details and tap 'Report an Issue' to start the refund process.",
  },
  {
    question: "How do I contact support?",
    answer: "You can contact our support team through this app by tapping the 'Contact Us' button below. We're available 24/7 to help with any questions or concerns.",
  },
  {
    question: "Can I cancel my order?",
    answer: "You can cancel your order within 5 minutes of placing it. After that, the restaurant may have already started preparing your food. Go to your order details and tap 'Cancel Order' if available.",
  },
  {
    question: "How do I add a tip?",
    answer: "During checkout, you'll have the option to add a tip for your rider. You can choose from preset amounts or enter a custom tip. Tips go directly to the delivery rider.",
  },
];

export default function HelpSupport() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/profile" showFavorites={false} />
      <main className="pb-28 px-6 pt-4">
        <h1 className="headline-md text-on-surface mb-6">Help & Support</h1>

        <div className="space-y-3 mb-8">
          {faqs.map((faq, index) => (
            <div key={index} className="card overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-4 flex items-center justify-between text-left"
              >
                <span className="body-md text-on-surface font-semibold pr-4">
                  {faq.question}
                </span>
                <i
                  className={`fa-solid fa-chevron-down text-on-surface-variant transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                ></i>
              </button>
              {openIndex === index && (
                <div className="px-4 pb-4 pt-0">
                  <p className="body-md text-on-surface-variant border-t border-outline-variant/30 pt-3">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="label-lg text-on-surface">Contact Us</h2>

          <button className="card w-full p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container-low transition-colors">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <i className="fa-solid fa-envelope text-primary"></i>
            </div>
            <div className="flex-1 text-left">
              <p className="body-md text-on-surface font-semibold">
                Email Support
              </p>
              <p className="label-sm text-on-surface-variant">
                Get help via email
              </p>
            </div>
            <i className="fa-solid fa-chevron-right text-outline"></i>
          </button>

          <button className="card w-full p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container-low transition-colors">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <i className="fa-solid fa-headset text-primary"></i>
            </div>
            <div className="flex-1 text-left">
              <p className="body-md text-on-surface font-semibold">
                Live Chat
              </p>
              <p className="label-sm text-on-surface-variant">
                Chat with an agent
              </p>
            </div>
            <i className="fa-solid fa-chevron-right text-outline"></i>
          </button>

          <button className="card w-full p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container-low transition-colors">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <i className="fa-solid fa-phone text-primary"></i>
            </div>
            <div className="flex-1 text-left">
              <p className="body-md text-on-surface font-semibold">
                Call Support
              </p>
              <p className="label-sm text-on-surface-variant">
                1-800-FOOD (3663)
              </p>
            </div>
            <i className="fa-solid fa-chevron-right text-outline"></i>
          </button>
        </div>

        <div className="mt-8 p-4 bg-surface-container-low rounded-xl">
          <p className="body-md text-on-surface-variant text-center">
            FoodTarsi v0.1.0 • We're here to help 24/7
          </p>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}