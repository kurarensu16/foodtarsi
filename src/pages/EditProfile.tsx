import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Input from "../components/Input";
import BottomNav from "../components/BottomNav";
import { useAuth } from "../contexts/AuthContext";

export default function EditProfile() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: user?.name || "Juan Dela Cruz",
    email: user?.email || "juan.delacruz@email.com",
    phone: user?.phone || "+63 912 345 6789",
    dateOfBirth: "1995-06-15",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    updateUser({ name: formData.fullName, email: formData.email, phone: formData.phone });
    alert("Profile saved successfully!");
    navigate(-1);
  };

  const displayPhoto = photoPreview || user?.avatar;

  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/profile" showFavorites={false} />
      <main className="pb-28 px-6 pt-4">
        <h1 className="headline-md text-on-surface mb-6">Edit Profile</h1>

        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            {displayPhoto ? (
              <img
                src={displayPhoto}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-surface-container-high flex items-center justify-center border-4 border-white shadow-lg">
                <i className="fa-solid fa-circle-user text-primary text-[4.5rem]"></i>
              </div>
            )}
            <button
              onClick={handlePhotoClick}
              className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-md cursor-pointer hover:bg-primary-hover transition-colors"
            >
              <i className="fa-solid fa-camera text-on-primary text-sm"></i>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>
          <p className="label-lg text-primary cursor-pointer hover:underline" onClick={handlePhotoClick}>
            Change Photo
          </p>
        </div>

        <div className="space-y-4">
          <Input
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
          />

          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />

          <Input
            label="Date of Birth"
            name="dateOfBirth"
            type="text"
            value={formData.dateOfBirth}
            onChange={handleChange}
            placeholder="YYYY-MM-DD"
          />
        </div>

        <div className="mt-8">
          <button
            onClick={handleSave}
            className="btn-primary w-full"
          >
            Save Changes
          </button>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}