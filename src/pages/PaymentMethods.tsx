import { useState } from "react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import Input from "../components/Input";

interface Card {
  id: number;
  brand: "visa" | "mastercard";
  last4: string;
  expiry: string;
  holderName: string;
  isDefault: boolean;
}

const initialCards: Card[] = [
  {
    id: 1,
    brand: "visa",
    last4: "4242",
    expiry: "12/27",
    holderName: "JUAN DELA CRUZ",
    isDefault: true,
  },
  {
    id: 2,
    brand: "mastercard",
    last4: "8888",
    expiry: "06/26",
    holderName: "JUAN DELA CRUZ",
    isDefault: false,
  },
];

export default function PaymentMethods() {
  const [cards, setCards] = useState<Card[]>(initialCards);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    cardNumber: "",
    holderName: "",
    expiry: "",
    cvv: "",
    isDefault: false,
  });

  const handleDelete = (id: number) => {
    setCards(cards.filter((c) => c.id !== id));
  };

  const handleEdit = (card: Card) => {
    setEditingId(card.id);
    setFormData({
      cardNumber: "",
      holderName: card.holderName,
      expiry: card.expiry,
      cvv: "",
      isDefault: card.isDefault,
    });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.cardNumber || !formData.holderName || !formData.expiry || !formData.cvv) {
      alert("Please fill in all card details");
      return;
    }

    const last4 = formData.cardNumber.slice(-4);
    const brand: "visa" | "mastercard" = formData.cardNumber.startsWith("4") ? "visa" : "mastercard";

    if (editingId) {
      setCards(
        cards.map((c) =>
          c.id === editingId
            ? { ...c, holderName: formData.holderName, expiry: formData.expiry, isDefault: formData.isDefault }
            : c
        )
      );
    } else {
      setCards([
        ...cards,
        {
          id: Date.now(),
          brand,
          last4,
          expiry: formData.expiry,
          holderName: formData.holderName,
          isDefault: formData.isDefault,
        },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData({
      cardNumber: "",
      holderName: "",
      expiry: "",
      cvv: "",
      isDefault: false,
    });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      cardNumber: "",
      holderName: "",
      expiry: "",
      cvv: "",
      isDefault: false,
    });
  };

  if (showForm) {
    return (
      <div className="min-h-screen bg-background text-on-surface">
        <Header showBackButton backHref="/profile/payment" showFavorites={false} />
        <main className="pb-28 px-6 pt-4">
          <h1 className="headline-md text-on-surface mb-6">
            {editingId ? "Edit Card" : "Add New Card"}
          </h1>

          <div className="space-y-4">
            <Input
              label="Card Number"
              value={formData.cardNumber}
              onChange={(e) =>
                setFormData({ ...formData, cardNumber: e.target.value.replace(/\D/g, "").slice(0, 16) })
              }
              placeholder="1234 5678 9012 3456"
            />

            <Input
              label="Cardholder Name"
              value={formData.holderName}
              onChange={(e) =>
                setFormData({ ...formData, holderName: e.target.value.toUpperCase() })
              }
              placeholder="JUAN DELA CRUZ"
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry Date"
                value={formData.expiry}
                onChange={(e) => {
                  let val = e.target.value.replace(/\D/g, "").slice(0, 4);
                  if (val.length > 2) val = val.slice(0, 2) + "/" + val.slice(2);
                  setFormData({ ...formData, expiry: val });
                }}
                placeholder="MM/YY"
              />

              <Input
                label="CVV"
                value={formData.cvv}
                onChange={(e) =>
                  setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) })
                }
                placeholder="123"
                type="password"
              />
            </div>

            <button
              onClick={() =>
                setFormData({ ...formData, isDefault: !formData.isDefault })
              }
              className="card w-full p-4 flex items-center gap-3 cursor-pointer"
            >
              <div
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                  formData.isDefault
                    ? "bg-primary border-primary"
                    : "border-outline"
                }`}
              >
                {formData.isDefault && (
                  <i className="fa-solid fa-check text-on-primary text-xs"></i>
                )}
              </div>
              <span className="body-md text-on-surface">Set as default</span>
            </button>
          </div>

          <div className="mt-8 space-y-3">
            <button onClick={handleSave} className="btn-primary w-full">
              {editingId ? "Update Card" : "Add Card"}
            </button>
            <button onClick={handleCancel} className="btn-secondary w-full">
              Cancel
            </button>
          </div>
        </main>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/profile" showFavorites={false} />
      <main className="pb-28 px-6 pt-4">
        <h1 className="headline-md text-on-surface mb-6">Payment Methods</h1>

        {cards.length === 0 ? (
          <div className="text-center py-12">
            <i className="fa-solid fa-credit-card text-6xl text-outline mb-4"></i>
            <h3 className="headline-md text-on-surface mb-2">
              No saved cards
            </h3>
            <p className="body-md text-on-surface-variant mb-6">
              Add cards for faster checkout
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary"
            >
              Add Card
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {cards.map((card) => (
              <div key={card.id} className="card p-4 relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-10 bg-surface-container-high rounded-lg flex items-center justify-center">
                      {card.brand === "visa" ? (
                        <span className="text-xl font-bold text-blue-600 italic">
                          VISA
                        </span>
                      ) : (
                        <div className="flex gap-1">
                          <div className="w-4 h-4 rounded-full bg-red-600"></div>
                          <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="body-md text-on-surface font-semibold">
                        •••• •••• •••• {card.last4}
                      </p>
                      <p className="label-sm text-on-surface-variant">
                        Expires {card.expiry}
                      </p>
                    </div>
                  </div>
                  {card.isDefault && (
                    <span className="bg-primary-container text-on-primary-container px-2 py-0.5 rounded text-xs">
                      Default
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-outline-variant/30">
                  <p className="label-sm text-on-surface-variant">
                    {card.holderName}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(card)}
                      className="p-2 hover:bg-surface-container-high rounded-full transition-colors"
                    >
                      <i className="fa-solid fa-pen text-on-surface-variant"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(card.id)}
                      className="p-2 hover:bg-surface-container-high rounded-full transition-colors"
                    >
                      <i className="fa-solid fa-trash text-error"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6">
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary w-full"
          >
            <i className="fa-solid fa-plus"></i>
            Add New Card
          </button>
        </div>

        <div className="mt-6 p-4 bg-surface-container-low rounded-xl">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-shield-halved text-primary text-xl"></i>
            <p className="body-md text-on-surface-variant">
              Your card information is secure and encrypted
            </p>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}