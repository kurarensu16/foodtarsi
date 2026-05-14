import { useState } from "react";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import Input from "../components/Input";

interface Address {
  id: number;
  label: string;
  street: string;
  building: string;
  notes: string;
  isDefault: boolean;
}

const initialAddresses: Address[] = [
  {
    id: 1,
    label: "Home",
    street: "123 University Road",
    building: "Room 101, Engineering Building",
    notes: "Ring the doorbell twice",
    isDefault: true,
  },
  {
    id: 2,
    label: "Work",
    street: "456 Business Park Ave",
    building: "Floor 3, Suite 305",
    notes: "Delivery to reception",
    isDefault: false,
  },
  {
    id: 3,
    label: "Other",
    street: "789 Sunset Boulevard",
    building: "Apartment 12B",
    notes: "",
    isDefault: false,
  },
];

export default function SavedAddresses() {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    label: "Home",
    street: "",
    building: "",
    notes: "",
    isDefault: false,
  });

  const handleDelete = (id: number) => {
    setAddresses(addresses.filter((a) => a.id !== id));
  };

  const handleEdit = (address: Address) => {
    setEditingId(address.id);
    setFormData({
      label: address.label,
      street: address.street,
      building: address.building,
      notes: address.notes,
      isDefault: address.isDefault,
    });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.street) {
      alert("Please enter a street address");
      return;
    }

    if (editingId) {
      setAddresses(
        addresses.map((a) =>
          a.id === editingId ? { ...formData, id: editingId } : a
        )
      );
    } else {
      setAddresses([
        ...addresses,
        { ...formData, id: Date.now() },
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setFormData({
      label: "Home",
      street: "",
      building: "",
      notes: "",
      isDefault: false,
    });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      label: "Home",
      street: "",
      building: "",
      notes: "",
      isDefault: false,
    });
  };

  if (showForm) {
    return (
      <div className="min-h-screen bg-background text-on-surface">
        <Header showBackButton backHref="/profile/addresses" showFavorites={false} />
        <main className="pb-28 px-6 pt-4">
          <h1 className="headline-md text-on-surface mb-6">
            {editingId ? "Edit Address" : "Add New Address"}
          </h1>

          <div className="space-y-4">
            <div>
              <label className="label-lg text-on-surface-variant ml-1 block mb-2">
                Address Label
              </label>
              <div className="flex gap-2">
                {["Home", "Work", "Other"].map((label) => (
                  <button
                    key={label}
                    onClick={() => setFormData({ ...formData, label })}
                    className={`px-4 py-2 rounded-lg label-lg transition-all ${
                      formData.label === label
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-high text-on-surface-variant"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Street Address"
              value={formData.street}
              onChange={(e) =>
                setFormData({ ...formData, street: e.target.value })
              }
              placeholder="Enter street address"
            />

            <Input
              label="Building / Room (Optional)"
              value={formData.building}
              onChange={(e) =>
                setFormData({ ...formData, building: e.target.value })
              }
              placeholder="e.g., Room 101, Floor 3"
            />

            <Input
              label="Delivery Notes (Optional)"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              placeholder="e.g., Ring doorbell twice"
            />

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
              {editingId ? "Update Address" : "Save Address"}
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
        <h1 className="headline-md text-on-surface mb-6">Saved Addresses</h1>

        {addresses.length === 0 ? (
          <div className="text-center py-12">
            <i className="fa-solid fa-location-dot text-6xl text-outline mb-4"></i>
            <h3 className="headline-md text-on-surface mb-2">
              No saved addresses
            </h3>
            <p className="body-md text-on-surface-variant mb-6">
              Add addresses for faster checkout
            </p>
            <button
              onClick={() => setShowForm(true)}
              className="btn-primary"
            >
              Add Address
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="card p-4 relative"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                    <i
                      className={`fa-solid fa-${
                        address.label === "Home"
                          ? "house"
                          : address.label === "Work"
                          ? "briefcase"
                          : "location-dot"
                      } text-primary`}
                    ></i>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="body-md text-on-surface font-semibold">
                        {address.label}
                      </p>
                      {address.isDefault && (
                        <span className="bg-primary-container text-on-primary-container px-2 py-0.5 rounded text-xs">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="body-md text-on-surface-variant">
                      {address.street}
                    </p>
                    {address.building && (
                      <p className="body-md text-on-surface-variant">
                        {address.building}
                      </p>
                    )}
                    {address.notes && (
                      <p className="label-sm text-outline mt-1">
                        Note: {address.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(address)}
                      className="p-2 hover:bg-surface-container-high rounded-full transition-colors"
                    >
                      <i className="fa-solid fa-pen text-on-surface-variant"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(address.id)}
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
            Add New Address
          </button>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}