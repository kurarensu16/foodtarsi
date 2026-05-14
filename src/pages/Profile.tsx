import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import { useAuth } from "../contexts/AuthContext";

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
      updateUser({ avatar: url });
    }
  };

  const displayPhoto = photoPreview || user?.avatar;
  return (
    <div className="min-h-screen bg-background text-on-surface">
      <Header showBackButton backHref="/home" showFavorites={false} />
      <main className="pb-28 px-6 pt-4">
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
          <h1 className="headline-md text-on-surface">Juan Dela Cruz</h1>
          <p className="body-md text-on-surface-variant">
            juan.delacruz@email.com
          </p>
        </div>

        <div className="space-y-4">
          <Link to="/profile/edit" className="block">
            <div className="card w-full p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container-low transition-colors">
              <i className="fa-solid fa-user text-primary"></i>
              <div className="flex-1 text-left">
                <p className="body-md text-on-surface font-semibold">
                  Edit Profile
                </p>
                <p className="label-sm text-on-surface-variant">
                  Update your personal info
                </p>
              </div>
              <i className="fa-solid fa-chevron-right text-outline"></i>
            </div>
          </Link>

          <Link to="/profile/addresses" className="block">
            <div className="card w-full p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container-low transition-colors">
              <i className="fa-solid fa-location-dot text-primary"></i>
              <div className="flex-1 text-left">
                <p className="body-md text-on-surface font-semibold">
                  Saved Addresses
                </p>
                <p className="label-sm text-on-surface-variant">
                  Manage delivery addresses
                </p>
              </div>
              <i className="fa-solid fa-chevron-right text-outline"></i>
            </div>
          </Link>

          <Link to="/profile/payment" className="block">
            <div className="card w-full p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container-low transition-colors">
              <i className="fa-solid fa-credit-card text-primary"></i>
              <div className="flex-1 text-left">
                <p className="body-md text-on-surface font-semibold">
                  Payment Methods
                </p>
                <p className="label-sm text-on-surface-variant">
                  Add or remove cards
                </p>
              </div>
              <i className="fa-solid fa-chevron-right text-outline"></i>
            </div>
          </Link>

          <Link to="/profile/notifications" className="block">
            <div className="card w-full p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container-low transition-colors">
              <i className="fa-solid fa-bell text-primary"></i>
              <div className="flex-1 text-left">
                <p className="body-md text-on-surface font-semibold">
                  Notifications
                </p>
                <p className="label-sm text-on-surface-variant">
                  Manage notification preferences
                </p>
              </div>
              <i className="fa-solid fa-chevron-right text-outline"></i>
            </div>
          </Link>

          <Link to="/profile/help" className="block">
            <div className="card w-full p-4 flex items-center gap-4 cursor-pointer hover:bg-surface-container-low transition-colors">
              <i className="fa-solid fa-circle-question text-primary"></i>
              <div className="flex-1 text-left">
                <p className="body-md text-on-surface font-semibold">
                  Help & Support
                </p>
                <p className="label-sm text-on-surface-variant">
                  FAQs and contact support
                </p>
              </div>
              <i className="fa-solid fa-chevron-right text-outline"></i>
            </div>
          </Link>
        </div>

        <div className="mt-8">
          <button
            onClick={handleLogout}
            className="w-full h-12 border-2 border-error text-error rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-error/5 transition-colors"
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            Log Out
          </button>
        </div>

        <p className="text-center label-sm text-outline mt-8">
          FoodTarsi v0.1.0
        </p>
      </main>
      <BottomNav />
    </div>
  );
}
