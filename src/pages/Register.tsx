"use client";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Input from "../components/Input";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      const success = await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });
      
      if (success) {
        navigate('/login');
      } else {
        setErrors({ general: "Registration failed. Please try again." });
      }
    } catch (err) {
      setErrors({ general: "Registration failed. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex items-center justify-center">
      
      <main className="flex-grow px-6 pt-8 pb-40 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="flex flex-col items-center mb-12">
            <div className="mb-8">
              <img
                src="/logo.png"
                alt="FoodTarsi Logo"
                className="w-20 h-20 object-contain"
              />
            </div>
            <h1 className="headline-lg text-primary tracking-tight text-center">
              Join FoodTarsi
            </h1>
            <p className="body-md text-on-surface-variant text-center mt-2">
              Create your account to start ordering
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              id="name"
              label="Full Name"
              placeholder="Juan dela Cruz"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('name', e.target.value)}
              disabled={isLoading}
              error={errors.name}
            />
            
            <Input
              id="email"
              label="Email"
              placeholder="hello@example.com"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('email', e.target.value)}
              disabled={isLoading}
              error={errors.email}
            />
            
            <Input
              id="phone"
              label="Phone Number"
              placeholder="09xx xxx xxxx"
              type="tel"
              autoComplete="tel"
              value={formData.phone}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('phone', e.target.value)}
              disabled={isLoading}
              error={errors.phone}
            />
            
            <Input
              id="password"
              label="Password"
              placeholder="Create a password"
              type="password"
              showPasswordToggle
              autoComplete="new-password"
              value={formData.password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('password', e.target.value)}
              disabled={isLoading}
              error={errors.password}
            />
            
            <Input
              id="confirmPassword"
              label="Confirm Password"
              placeholder="Confirm your password"
              type="password"
              showPasswordToggle
              autoComplete="new-password"
              value={formData.confirmPassword}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('confirmPassword', e.target.value)}
              disabled={isLoading}
              error={errors.confirmPassword}
            />

            {errors.general && (
              <p className="label-sm text-error mt-4">
                {errors.general}
              </p>
            )}

            <button
              type="submit"
              className="btn-primary w-full mt-6"
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Creating Account...</span>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>

          <div className="my-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-grow h-px bg-outline-variant/50"></div>
              <span className="label-lg text-on-surface-variant whitespace-nowrap">Already have an account?</span>
              <div className="flex-grow h-px bg-outline-variant/50"></div>
            </div>
            <Link 
              to="/login" 
              className="btn-secondary w-full"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
