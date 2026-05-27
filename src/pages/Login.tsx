"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Input from "../components/Input";
import { IMAGES } from "../lib/images";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const success = await login(email, password);
      
      if (success) {
        navigate('/home');
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex items-center justify-center">
      
      <main className="flex-grow px-6 pt-8 pb-40 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-16">
            <div className="mb-8">
              <img
                src="/logo.png"
                alt="FoodTarsi Logo"
                className="w-24 h-24 object-contain"
              />
            </div>
            <h1 className="headline-lg text-primary tracking-tight text-center">
              FoodTarsi
            </h1>
            <p className="body-md text-on-surface-variant text-center mt-2">
              Fresh from the field to your table.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Pitch Mode Quick Login */}
            <div className="p-4 rounded-2xl border border-dashed border-primary/40 bg-primary/5 flex flex-col items-center gap-3 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-primary font-semibold label-lg">
                <i className="fa-solid fa-bolt text-amber-500 animate-pulse"></i>
                <span>Pitch Mode Quick Fill</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmail("user@foodtarsi.com");
                  setPassword("password123");
                }}
                className="flex items-center justify-center gap-3 px-4 py-3 bg-white hover:bg-primary-container/20 border border-primary/20 hover:border-primary/50 text-on-surface hover:text-primary rounded-xl transition-all duration-200 cursor-pointer active:scale-[0.98] shadow-sm w-full"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/50 flex items-center justify-center bg-primary/10 flex-shrink-0">
                  <img
                    src={IMAGES.userAvatar}
                    alt="John Doe"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-left flex-grow">
                  <p className="label-lg font-bold text-on-surface">John Doe (Demo User)</p>
                  <p className="text-xs text-on-surface-variant">user@foodtarsi.com • password123</p>
                </div>
                <i className="fa-solid fa-chevron-right text-primary/70 text-xs"></i>
              </button>
            </div>

            <Input
              id="email"
              label="Email or Phone"
              placeholder="hello@example.com"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              disabled={isLoading}
            />
            
            <Input
              id="password"
              label="Password"
              placeholder="Enter your password"
              type="password"
              error={error}
              showPasswordToggle
              autoComplete="current-password"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              disabled={isLoading}
            />
            
            {error && (
              <p className="label-sm text-error mt-2">
                {error}
              </p>
            )}

            <div className="flex justify-end">
              <Link 
                to="/register" 
                className="label-lg text-primary hover:underline transition-all"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="btn-primary mt-4 w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Logging in...</span>
              ) : (
                <span>Log In</span>
              )}
            </button>
          </form>

          <div className="my-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-grow h-px bg-outline-variant/50"></div>
              <span className="label-lg text-on-surface-variant whitespace-nowrap">or continue with</span>
              <div className="flex-grow h-px bg-outline-variant/50"></div>
            </div>
            <Link 
              to="/register" 
              className="btn-secondary w-full"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
