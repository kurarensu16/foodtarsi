import { useState } from "react";

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "tel" | "search";
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  showPasswordToggle?: boolean;
  className?: string;
  id?: string;
  name?: string;
  autoComplete?: string;
}

export default function Input({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
  disabled = false,
  showPasswordToggle = false,
  className = "",
  id,
  name,
  autoComplete,
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === "password" && showPassword ? "text" : type;

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label
          className="label-lg text-on-surface-variant ml-1 block"
          htmlFor={id}
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`input-field ${error ? "input-error" : ""} ${showPasswordToggle ? "pr-12" : ""} cursor-text transition-all duration-200`}
        />
        {showPasswordToggle && (
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary cursor-pointer transition-colors duration-200 active:scale-95"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </button>
        )}
      </div>
      {error && (
        <p className="text-error label-sm ml-1 flex items-center gap-1">
          <i className="fa-solid fa-circle-exclamation text-base"></i>
          {error}
        </p>
      )}
    </div>
  );
}
