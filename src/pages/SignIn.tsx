import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { ArrowLeft, Eye } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import { SafeImage } from "@/components/ui/safe-image";
import { useUserStore } from "@/stores/userStore";

type Form = {
  email: string;
  password: string;
};

function SignIn() {
  const [hidden, sethidden] = useState<boolean>(true);
  const [localError, setLocalError] = useState("");
  const [form, setForm] = useState<Form>({
    email: "",
    password: "",
  });
  
  const navigate = useNavigate();
  const { login, isLoading, error, isAuthenticated, clearError } = useUserStore();

  // Navigate to home if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  // Clear error when component mounts or email/password changes
  useEffect(() => {
    clearError();
    setLocalError("");
  }, [form.email, form.password, clearError]);

  const handleOnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearError();

    // Basic validation
    if (!form.email || !form.password) {
      setLocalError("Please fill in all fields");
      return;
    }

    // if (form.password.length < 6) {
    //   setLocalError("Password must be at least 6 characters");
    //   return;
    // }

    try {
      await login(form.email, form.password);
      // Navigate on success (handled by useEffect as well, but this is immediate)
      navigate("/");
    } catch (err) {
      // Error is handled by the store
      console.error("Login error:", err);
    }
  };

  const displayError = error || localError;

  //   console.log("form", form, "hidden", hidden)
  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen bg-gradient-to-br from-background via-electric-blue/5 to-background">
      <form onSubmit={handleOnSubmit} className="flex flex-col items-center">
        <Card className="mx-4 w-full md:w-[400px]">
          <CardHeader className="text-xl md:text-3xl font-bold items-center flex flex-col gap-4">
            <SafeImage
              src="/lovable-uploads/21fb771b-0934-45d4-b2a1-1bc1ea36e197.png"
              alt="SPiR Logo"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />
            Sign in
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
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
              <Label className="text-sm md:text-lg">Password</Label>
              <div className="relative w-full">
                <Input
                  value={form.password}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, password: e.target.value }))
                  }
                  type={hidden ? "password" : "text"}
                  placeholder="Enter your password..."
                  className="w-full text-sm md:text-lg pr-10" // add right padding for icon
                />
                <Eye
                  onClick={() => sethidden((prev) => !prev)}
                  size={16}
                  className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-gray-300 text-gray-500 cursor-pointer"
                />
              </div>
            </div>
            {displayError && (
              <div className="text-sm text-red-500 mt-1">{displayError}</div>
            )}
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
            <div className="flex justify-between items-center">
                <span className="hover:text-electric-blue transition-all ease-in-out cursor-pointer hover:underline underline-offset-3">forgot password?</span>
                {/* <Button className="hover:text-electric-blue bg-transp">Sign up</Button> */}
                <button className="hover:text-electric-blue transition-all ease-in-out" onClick={()=>navigate('/sign-up')}>Sign up</button>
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

export default SignIn;
