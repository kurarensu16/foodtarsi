import { Link, useLocation } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

const navItems = [
  { href: "/home", icon: "fa-house", label: "Home" },
  { href: "/search", icon: "fa-magnifying-glass", label: "Search" },
  { href: "/cart", icon: "fa-cart-shopping", label: "Cart" },
  { href: "/orders", icon: "fa-receipt", label: "Orders" },
  { href: "/profile", icon: "fa-user", label: "Profile" },
];

export default function BottomNav() {
  const location = useLocation();
  const { cart } = useCart();

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-surface/95 backdrop-blur-lg shadow-[0_-4px_24px_rgba(27,109,36,0.08)] border-t border-outline-variant/30 md:hidden">
      {navItems.map((item) => {
        const isActive =
          item.href === "/home"
            ? location.pathname === "/" || location.pathname === "/home"
            : location.pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            to={item.href}
            className={`flex flex-col items-center justify-center min-w-[56px] px-2 py-3 rounded-xl cursor-pointer transition-all duration-200 relative ${
              isActive
                ? "bg-primary/10"
                : "text-on-surface-variant hover:text-primary active:scale-95"
            }`}
          >
            <div className="relative">
              <i className={`fa-solid ${item.icon} ${isActive ? "text-xl font-bold text-primary" : "text-lg"}`}></i>
              {item.href === "/cart" && cart.itemCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-error text-on-error text-[10px] font-bold min-w-[18px] h-[18px] flex items-center justify-center rounded-full px-1">
                  {cart.itemCount > 99 ? "99+" : cart.itemCount}
                </span>
              )}
            </div>
            <span className={`text-[11px] leading-tight font-medium mt-0.5 ${isActive ? "text-primary" : "text-on-surface-variant"}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
