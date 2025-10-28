import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Eye, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { SafeImage } from "@/components/ui/safe-image";
import { useUserStore } from "@/stores/userStore";

type Form = {
  name: string;
  username: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;
};

function SignUp() {
  const [hidden, sethidden] = useState<boolean>(true);
  const [confirmHidden, setConfirmHidden] = useState<boolean>(true);
  const [form, setForm] = useState<Form>({
    name: "",
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });
  const [localError, setLocalError] = useState<string>("");

  const navigate = useNavigate();
  const { signup, isLoading, error, isAuthenticated, clearError } = useUserStore();

  // Navigate to home if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  // Clear error when form changes
  useEffect(() => {
    clearError();
    setLocalError("");
  }, [form.email, form.password, clearError]);

  const handleOnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    // Validation
    if (form.password !== form.confirmPassword) {
      setLocalError("Passwords do not match");
      return;
    }

    if (form.password.length < 6) {
      setLocalError("Password must be at least 6 characters");
      return;
    }

    if (!form.name || !form.username || !form.email || !form.password) {
      setLocalError("Please fill in all required fields");
      return;
    }

    try {
      await signup({
        name: form.name,
        username: form.username,
        email: form.email,
        phoneNumber: form.phoneNumber || undefined,
        password: form.password,
      });
      // Navigate on success
      navigate("/");
    } catch (err) {
      // Error is handled by the store
      console.error("Signup error:", err);
    }
  };

  const displayError = error || localError;

  return (
    <div className="bg-gradient-to-br from-background via-electric-blue/5 to-background min-h-screen w-screen pt-10 md:pt-14 pb-10 flex flex-col items-center justify-start">
      <form
        onSubmit={handleOnSubmit}
        className="flex flex-col items-center w-full"
      >
        <Card className="mx-4 w-full md:w-[400px]">
          <CardHeader className="text-xl md:text-3xl font-bold items-center flex flex-col gap-4">
            <SafeImage
              src="/lovable-uploads/21fb771b-0934-45d4-b2a1-1bc1ea36e197.png"
              alt="SPiR Logo"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />
            Sign up
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <Label className="text-sm md:text-lg">Name</Label>
              <Input
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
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
                  setForm((prev) => ({ ...prev, username: e.target.value }))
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
                  setForm((prev) => ({ ...prev, email: e.target.value }))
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
                  value={form.phoneNumber}
                  onChange={(value) =>
                    setForm((prev) => ({ ...prev, phoneNumber: value || "" }))
                  }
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
                    setForm((prev) => ({ ...prev, password: e.target.value }))
                  }
                  type={hidden ? "password" : "text"}
                  placeholder="Enter your password..."
                  className="w-full text-sm md:text-lg pr-10"
                  required
                />
                <Eye
                  aria-label={hidden ? "Show password" : "Hide password"}
                  onClick={() => sethidden((prev) => !prev)}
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
                  aria-label={
                    confirmHidden
                      ? "Show confirm password"
                      : "Hide confirm password"
                  }
                  onClick={() => setConfirmHidden((prev) => !prev)}
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-gray-300 text-gray-500 cursor-pointer"
                />
              </div>
            </div>

            {displayError && (
              <div className="text-sm text-red-500 mt-1">{displayError}</div>
            )}

            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Signing up..." : "Sign up"}
            </Button>

            <div className="flex justify-end items-center">
              <button
                type="button"
                className="hover:text-electric-blue transition-all ease-in-out"
                onClick={() => navigate("/sign-in")}
              >
                Sign in
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="w-full md:w-[400px] flex justify-end mt-4 px-4 md:px-0">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => navigate("/")}
            className="gap-2 text-muted-foreground hover:text-primary hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </form>
    </div>
  );
}

export default SignUp;
