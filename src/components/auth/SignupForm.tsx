import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneInput, { parsePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { useUserStore } from "@/stores/userStore";

type SignupFormProps = {
  onSuccess?: () => void;
  onSignInClick?: () => void;
  submitLabel?: string;
  className?: string;
};

export const SignupForm = ({
  onSuccess,
  onSignInClick,
  submitLabel = "Sign up",
  className = "",
}: SignupFormProps) => {
  const navigate = useNavigate();
  const { signup, isLoading, error, clearError } = useUserStore();

  const [hidden, setHidden] = useState(true);
  const [confirmHidden, setConfirmHidden] = useState(true);
  const [localError, setLocalError] = useState("");
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    country: "US",
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    clearError();
    setLocalError("");
  }, [form.email, form.password, form.confirmPassword, clearError]);

  const handleOnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    if (form.password !== form.confirmPassword) {
      setLocalError("Passwords do not match");
      return;
    }

    if (form.password.length < 6) {
      setLocalError("Password must be at least 6 characters");
      return;
    }

    if (!form.name || !form.username || !form.email || !form.password || !form.phone || !form.country) {
      setLocalError("Please fill in all required fields");
      return;
    }

    try {
      await signup({
        name: form.name,
        username: form.username,
        email: form.email,
        phone: form.phone,
        country: form.country,
        password: form.password,
      });

      if (onSuccess) {
        onSuccess();
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Signup error:", err);
    }
  };

  const displayError = error || localError;

  const handlePhoneChange = (value: string | undefined) => {
    let country = "US";

    if (value) {
      try {
        const phoneNumber = parsePhoneNumber(value);
        if (phoneNumber && phoneNumber.country) {
          country = phoneNumber.country;
        }
      } catch (error) {
        console.warn("Failed to parse phone number:", error);
      }
    }

    setForm((prev) => ({
      ...prev,
      phone: value || "",
      country,
    }));
  };

  return (
    <form onSubmit={handleOnSubmit} className={`flex flex-col gap-4 ${className}`}>
      <div className="flex flex-col gap-1">
        <Label className="text-sm md:text-lg">Name</Label>
        <Input
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              name: e.target.value,
            }))
          }
          value={form.name}
          placeholder="Enter your name..."
          type="text"
          className="text-sm md:text-lg"
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label className="text-sm md:text-lg">Username</Label>
        <Input
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              username: e.target.value,
            }))
          }
          value={form.username}
          placeholder="Enter your username..."
          className="text-sm md:text-lg"
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label className="text-sm md:text-lg">Email</Label>
        <Input
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              email: e.target.value,
            }))
          }
          value={form.email}
          placeholder="Enter your email..."
          type="email"
          className="text-sm md:text-lg"
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <Label className="text-sm md:text-lg">Phone Number</Label>
        <div className="phone-input-wrapper">
          <PhoneInput
            international
            defaultCountry="US"
            value={form.phone}
            onChange={handlePhoneChange}
            placeholder="Enter your phone number..."
            className="phone-input-custom"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <Label className="text-sm md:text-lg">Password</Label>
        <div className="relative w-full">
          <Input
            value={form.password}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                password: e.target.value,
              }))
            }
            type={hidden ? "password" : "text"}
            placeholder="Enter your password..."
            className="w-full text-sm md:text-lg pr-10"
            required
          />
          <Eye
            aria-label={hidden ? "Show password" : "Hide password"}
            onClick={() => setHidden((prev) => !prev)}
            size={16}
            className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-gray-300 text-gray-500 cursor-pointer"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <Label className="text-sm md:text-lg">Confirm Password</Label>
        <div className="relative w-full">
          <Input
            value={form.confirmPassword}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                confirmPassword: e.target.value,
              }))
            }
            type={confirmHidden ? "password" : "text"}
            placeholder="Confirm your password..."
            className="w-full text-sm md:text-lg pr-10"
            required
          />
          <Eye
            aria-label={confirmHidden ? "Show confirm password" : "Hide confirm password"}
            onClick={() => setConfirmHidden((prev) => !prev)}
            size={16}
            className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-gray-300 text-gray-500 cursor-pointer"
          />
        </div>
      </div>

      {displayError && <div className="text-sm text-red-500 mt-1">{displayError}</div>}

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Signing up..." : submitLabel}
      </Button>

      <div className="flex justify-end items-center text-xs md:text-sm text-muted-foreground">
        <button
          type="button"
          className="hover:text-electric-blue transition-all ease-in-out"
          onClick={
            onSignInClick
              ? onSignInClick
              : () => {
                  navigate("/sign-in");
                }
          }
        >
          Already have an account? Sign in
        </button>
      </div>
    </form>
  );
};

