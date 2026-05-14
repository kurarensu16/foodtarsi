import { Link } from "react-router-dom";
import { IMAGES } from "../lib/images";

interface HeaderProps {
  showBackButton?: boolean;
  backHref?: string;
  showFavorites?: boolean;
  showProfile?: boolean;
}

export default function Header({
  showBackButton = false,
  backHref = "/home",
  showFavorites = true,
  showProfile = false,
}: HeaderProps) {
  return (
    <header className="w-full top-0 sticky z-40 shadow-sm bg-surface/80 backdrop-blur-md flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3">
        {showBackButton && (
          <Link to={backHref}>
            <button
              className="text-on-surface-variant p-2 hover:bg-surface-container-high hover:text-primary transition-all duration-200 rounded-full cursor-pointer -ml-2"
              aria-label="Go back"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
          </Link>
        )}
        <Link to="/home" className="flex items-center gap-3 cursor-pointer">
          <img
            src="/logo.png"
            alt="FoodTarsi"
            className="h-9 w-auto object-contain"
          />
          <span className="headline-lg text-primary font-bold tracking-tight">
            FoodTarsi
          </span>
        </Link>
      </div>
      <div className="flex items-center gap-4">
        {showFavorites && (
          <Link
            to="/favorites"
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-all duration-200 cursor-pointer"
            aria-label="Favorites"
          >
            <i className="fa-solid fa-heart text-primary"></i>
          </Link>
        )}
        {showProfile && (
          <Link
            to="/profile"
            className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant cursor-pointer hover:ring-2 hover:ring-primary transition-all duration-200"
          >
            <img
              alt="User profile"
              className="w-full h-full object-cover"
              src={IMAGES.userAvatar}
            />
          </Link>
        )}
      </div>
    </header>
  );
}
