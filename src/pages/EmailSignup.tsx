import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Mail, User, Loader2 } from "lucide-react";
import { QuizResults, QuizResponse, SpiderGraphResults, QuizQuestion } from "@/types/quiz";
import { generateCustomLoadoutImage } from "@/lib/custom-loadout-generator";
import { useUserStore } from "@/stores/userStore";
import { LoginForm } from "@/components/auth/LoginForm";
import { SignupForm } from "@/components/auth/SignupForm";
import { toast } from "@/components/ui/use-toast";
import { ToastAction } from "@/components/ui/toast";
import CustomSpiderGraph from "@/components/quiz/CustomSpiderGraph";
import { useSpiderGraph } from "@/hooks/useSpiderGraph";
import api from "@/services/service.api";
import { formatSurveyResponses } from "@/utils/quizUtils";

const emailSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(50, "Name must be less than 50 characters"),
  email: z.string().email("Please enter a valid email address"),
  agreedToPrivacy: z
    .boolean()
    .refine((val) => val === true, "You must agree to the privacy policy"),
});

type EmailFormData = z.infer<typeof emailSchema>;

const EmailSignup = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const { user } = useUserStore();

  // Get quiz data passed from the quiz results screen
  const locationState =
    (location.state as {
      results?: QuizResults;
      responses?: QuizResponse[];
      spiderGraphData?: SpiderGraphResults;
    rawSpiderGraphData?: SpiderGraphResults;
    questions?: QuizQuestion[];
    }) || {};
  const {
    results,
    responses,
    spiderGraphData: providedSpiderGraphData,
    rawSpiderGraphData: providedRawGraphData,
    questions = [],
  } = locationState;
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const agreedToPrivacy = watch("agreedToPrivacy");

  useEffect(() => {
    if (user?.name) {
      setValue("name", user.name);
    }
    if (user?.email) {
      setValue("email", user.email);
    }
  }, [user?.name, user?.email, setValue]);

  // Redirect if no quiz data
  if (!results || !responses) {
    navigate("/quiz");
    return null;
  }

  const backendUrl =
    import.meta.env.VITE_BACKEND_URL || "https://spir-web-backend.onrender.com";
  const { metrics: calculatedSpiderGraphData, rawMetrics: calculatedRawGraphData } = useSpiderGraph(
    responses ?? [],
    questions
  );
  const spiderGraphData = providedSpiderGraphData || calculatedSpiderGraphData;
  const rawGraphData = providedRawGraphData || calculatedRawGraphData;

  const verifyAccountStatus = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Authentication required");
    }

    const response = await fetch(`${backendUrl}/api/web/user/auth`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Unable to verify account status. Please try again.");
    }

    const data = await response.json();
    const isVerified =
      data?.data?.user?.isVerified ??
      data?.data?.isVerified ??
      data?.user?.isVerified ??
      data?.isVerified ??
      false;

    return Boolean(isVerified);
  };

  const handleResendVerification = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast({
        variant: "destructive",
        title: "Sign in required",
        description: "Please sign in to resend the verification email.",
      });
      return;
    }

    try {
      const response = await fetch(
        `${backendUrl}/api/mock/resend-verification`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to trigger resend email");
      }

      toast({
        title: "Verification email sent",
        description: "Check your inbox for the confirmation link.",
      });
    } catch (error) {
      console.error("Resend verification error:", error);
      toast({
        variant: "destructive",
        title: "Unable to resend email",
        description: "Please try again shortly.",
      });
    }
  };

  const onSubmit = async (data: EmailFormData) => {
    setIsSubmitting(true);

    if (!user) {
      toast({
        variant: "destructive",
        title: "Please sign in first",
        description: "Log in or create an account above to continue.",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const isVerified = await verifyAccountStatus();
      if (!isVerified) {
        toast({
          title: "Verify your email",
          description:
            "Please verify your account via the link we sent to your inbox.",
          action: (
            <ToastAction
              altText="Resend verification email"
              onClick={handleResendVerification}
            >
              Resend Email
            </ToastAction>
          ),
        });
        setIsSubmitting(false);
        return;
      }

      const token = localStorage.getItem("token")?.trim();

      const surveyPayload = formatSurveyResponses(responses, questions);

      await api.submitSurvey({
        survey: surveyPayload,
        graphData: rawGraphData,
        chatBotAnswers: [],
        isComplete: true,
        token,
      });

      const customLoadoutImage = await generateCustomLoadoutImage(
        data.name,
        results,
        responses
      );

      const response = await fetch(`${backendUrl}/api/send-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          results,
          responses,
          customLoadoutImage,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send email");
      }

      navigate("/email-success", {
        state: { name: data.name, email: data.email },
      });
    } catch (error) {
      console.error("Error sending email:", error);
      toast({
        variant: "destructive",
        title: "Unable to send your plan",
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getLeadLevelInfo = (level: number) => {
    switch (level) {
      case 5:
        return { label: "Elite Performer", color: "text-yellow-600" };
      case 4:
        return { label: "Advanced Optimizer", color: "text-purple-600" };
      case 3:
        return { label: "Committed Improver", color: "text-blue-600" };
      case 2:
        return { label: "Developing Habits", color: "text-green-600" };
      default:
        return { label: "Getting Started", color: "text-gray-600" };
    }
  };

  const leadInfo = getLeadLevelInfo(results.leadLevel);

  return (
    <div className="min-h-screen bg-background px-4 py-6">
      <div className="w-full md:max-w-[800px] mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Get Your Personalized SPiR Plan
          </h1>
          <p className="text-muted-foreground text-sm">
            Get your custom routine and welcome bundle via email in just one
            step
          </p>
        </div>

        <div
          className={`grid ${
            user ? "md:grid-cols-1" : "md:grid-cols-2"
          } grid-col-1 items-center gap-4`}
        >
          {/* Authentication */}
          {!user && (
            <Card className="p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Access Your Plan</h3>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setAuthMode((prev) =>
                      prev === "login" ? "signup" : "login"
                    )
                  }
                >
                  {authMode === "login"
                    ? "Need an account?"
                    : "Already registered?"}
                </Button>
              </div>
              {authMode === "login" ? (
                <LoginForm
                  submitLabel="Sign in & continue"
                  showForgotPasswordLink={false}
                  onSignUpClick={() => setAuthMode("signup")}
                  onSuccess={() => {
                    toast({
                      title: "Signed in successfully",
                      description:
                        "You can now request your personalized plan.",
                    });
                  }}
                />
              ) : (
                <SignupForm
                  submitLabel="Create account"
                  onSignInClick={() => setAuthMode("login")}
                  onSuccess={() => {
                    toast({
                      title: "Account created",
                      description:
                        "Please verify your email, then sign in to continue.",
                    });
                    setAuthMode("login");
                  }}
                />
              )}
            </Card>
          )}

          {/* Results Preview */}
          <Card className="p-6 mb-6">
            <div className="text-center">
              <h3 className="font-semibold mb-2">Your Results Preview</h3>
              <div className={`font-bold ${leadInfo.color}`}>
                {leadInfo.label} (Level {results.leadLevel})
              </div>
              <div className="text-sm text-muted-foreground mt-2">
                Your custom loadout will be attached to your email
              </div>
            </div>
            <div className="h-72 w-full mt-6">
              <CustomSpiderGraph data={spiderGraphData} />
            </div>
          </Card>
        </div>

        {/* Email Form */}
        <Card className="p-6 mx-auto max-w-lg">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Your Name
              </Label>
              <Input
                id="name"
                {...register('name')}
                placeholder="Enter your name"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="Enter your email"
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Privacy Agreement */}
            <div className="flex items-start space-x-2">
              <Checkbox
                id="privacy"
                checked={agreedToPrivacy}
                onCheckedChange={(checked) =>
                  setValue("agreedToPrivacy", checked as boolean)
                }
                className={
                  errors.agreedToPrivacy ? "border-red-500 mt-1" : "mt-1"
                }
              />
              <Label htmlFor="privacy" className="text-sm leading-relaxed">
                I agree to receive my personalized SPiR plan and updates via
                email
              </Label>
            </div>
            {errors.agreedToPrivacy && (
              <p className="text-red-500 text-sm">
                {errors.agreedToPrivacy.message}
              </p>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12"
              disabled={isSubmitting || !user}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending Your Plan...
                </>
              ) : (
                "Send My Personalized Plan"
              )}
            </Button>
            {!user && (
              <p className="text-xs text-muted-foreground text-center">
                Sign in or create an account above to enable this button.
              </p>
            )}
          </form>
        </Card>

        {/* Trust Indicators */}
        <div className="text-center mt-6 text-xs text-muted-foreground">
          <p>Join 2,000+ high performers already optimizing with SPiR</p>
        </div>
      </div>
    </div>
  );
};

export default EmailSignup;
