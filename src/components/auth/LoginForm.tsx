import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";

import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/stores/userStore";

type LoginFormProps = {
  onSuccess?: () => void;
  onSignUpClick?: () => void;
  showForgotPasswordLink?: boolean;
  submitLabel?: string;
  className?: string;
};

export const LoginForm = ({
  onSuccess,
  onSignUpClick,
  showForgotPasswordLink = true,
  submitLabel = "Sign in",
  className = "",
}: LoginFormProps) => {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError } = useUserStore();
  const [hidden, setHidden] = useState(true);
  const [localError, setLocalError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    clearError();
    setLocalError("");
  }, [form.email, form.password, clearError]);

  const handleOnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    if (!form.email || !form.password) {
      setLocalError("Please fill in all fields");
      return;
    }

    try {
      await login(form.email, form.password);
      if (onSuccess) {
        onSuccess();
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  const displayError = error || localError;

  return (
    <form onSubmit={handleOnSubmit} className={`flex flex-col gap-4 ${className}`}>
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
            onClick={() => setHidden((prev) => !prev)}
            size={16}
            className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-gray-300 text-gray-500 cursor-pointer"
          />
        </div>
      </div>

      {displayError && <div className="text-sm text-red-500 mt-1">{displayError}</div>}

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Signing in..." : submitLabel}
      </Button>

      <div className="flex justify-between items-center text-xs md:text-sm text-muted-foreground">
        {showForgotPasswordLink ? (
          <button
            type="button"
            className="hover:text-electric-blue transition-all ease-in-out"
            onClick={() => console.info("Forgot password flow not implemented yet")}
          >
            Forgot password?
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          className="hover:text-electric-blue transition-all ease-in-out"
          onClick={
            onSignUpClick
              ? onSignUpClick
              : () => {
                  navigate("/sign-up");
                }
          }
        >
          Sign up
        </button>
      </div>
    </form>
  );
};

