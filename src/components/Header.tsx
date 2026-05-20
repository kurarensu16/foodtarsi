import { Link } from "react-router-dom";
import { IMAGES } from "../lib/images";
import { useCart } from "../contexts/CartContext";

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
  const { cart } = useCart();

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

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center gap-6 bg-surface-container-high/40 border border-outline-variant/30 px-6 py-2 rounded-full backdrop-blur-md">
        <Link to="/home" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors label-lg font-medium">
          <i className="fa-solid fa-house"></i>
          <span>Home</span>
        </Link>
        <Link to="/search" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors label-lg font-medium">
          <i className="fa-solid fa-magnifying-glass"></i>
          <span>Search</span>
        </Link>
        <Link to="/cart" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors label-lg font-medium relative">
          <i className="fa-solid fa-cart-shopping"></i>
          <span>Cart</span>
          {cart.itemCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 bg-primary text-on-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-surface">
              {cart.itemCount}
            </span>
          )}
        </Link>
        <Link to="/orders" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors label-lg font-medium">
          <i className="fa-solid fa-receipt"></i>
          <span>Orders</span>
        </Link>
        <Link to="/profile" className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors label-lg font-medium">
          <i className="fa-solid fa-user"></i>
          <span>Profile</span>
        </Link>
      </nav>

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
