import React, { useEffect } from "react";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import { SafeImage } from "@/components/ui/safe-image";
import { useUserStore } from "@/stores/userStore";
import { LoginForm } from "@/components/auth/LoginForm";

function SignIn() {
  const navigate = useNavigate();
  const { isAuthenticated } = useUserStore();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen bg-gradient-to-br from-background via-electric-blue/5 to-background">
      <div className="flex flex-col items-center">
        <Card className="mx-4 w-full md:w-[400px]">
          <CardHeader className="text-xl md:text-xl items-center flex flex-col gap-8">
            <SafeImage
              src="/images/spir-logo.png"
              alt="SPiR Logo"
              className="h-12 sm:h-14 md:h-16 w-auto object-contain"
            />
            Sign in
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <LoginForm
              onSignUpClick={() => navigate("/sign-up")}
              showForgotPasswordLink
            />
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
      </div>
    </div>
  );
}

export default SignIn;
