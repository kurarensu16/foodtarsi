import { Link } from "react-router-dom";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  as?: "button" | "a";
  href?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = true,
  className = "",
  onClick,
  type = "button",
  disabled = false,
  icon,
  iconPosition = "left",
  as: Component = "button",
  href,
}: ButtonProps) {
  const sizeClasses = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-sm",
    lg: "h-14 px-6 text-base",
  };

  const variantClasses = {
    primary:
      "bg-primary-container text-on-primary-container shadow-md hover:shadow-lg hover:bg-primary/90 active:scale-[0.98]",
    secondary:
      "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant active:scale-[0.98]",
    outline:
      "border-2 border-primary text-primary bg-transparent hover:bg-primary/5 active:scale-[0.98]",
    ghost:
      "bg-transparent text-primary hover:bg-primary-container/10 active:scale-[0.98]",
  };

  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed";

  const classes = [
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (Component === "a" && href) {
    return (
      <Link to={href} className={classes}>
        {icon && iconPosition === "left" && icon}
        {children}
        {icon && iconPosition === "right" && icon}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </button>
  );
}
