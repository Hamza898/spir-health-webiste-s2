import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUserStore } from "@/stores/userStore";
import { Mail, Phone, MapPin, Calendar, CheckCircle2, XCircle, Globe } from "lucide-react";
import React from "react";

function Profile() {
  const { user } = useUserStore();

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Not set";
    try {
      // Handle different date formats
      if (dateString.includes("-")) {
        // Format: "2025-06-12T06:35:46.346Z" or "05-18-1999"
        if (dateString.includes("T")) {
          return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          });
        } else {
          // Format: "05-18-1999"
          const parts = dateString.split("-");
          if (parts.length === 3) {
            return new Date(`${parts[2]}-${parts[0]}-${parts[1]}`).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            });
          }
        }
      }
      return dateString;
    } catch {
      return dateString;
    }
  };

  const formatCountry = (country?: string) => {
    if (!country) return "Not set";
    return country.charAt(0).toUpperCase() + country.slice(1);
  };

  return (
    <div className="relative min-h-screen lg:mx-auto flex flex-col gap-40 max-w-[1400px]">
      <Navigation />
      
      <div className="flex flex-col gap-6 px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground">Your personal information and account details</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information Card */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p className="text-lg font-semibold">{user?.name || "Not set"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-lg font-medium">{user?.email || "Not set"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Phone Number</p>
                  <p className="text-lg font-medium">{user?.phone || user?.phoneNumber || "Not set"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-muted-foreground">@</span>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Username</p>
                  <p className="text-lg font-medium">{user?.username || "Not set"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information Card */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
              <CardDescription>Location and account status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Country</p>
                  <p className="text-lg font-medium">{formatCountry(user?.country)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Birthday</p>
                  <p className="text-lg font-medium">{formatDate(user?.birthday)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Timezone</p>
                  <p className="text-lg font-medium">{user?.utcOffset || "Not set"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {user?.isVerified ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                )}
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Verification Status</p>
                  <p className="text-lg font-medium">
                    {user?.isVerified ? "Verified" : "Not Verified"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Details Card */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Account Details</CardTitle>
              <CardDescription>Account creation and last login information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Account Created</p>
                  <p className="text-lg font-medium">{formatDate(user?.createdAt)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Login</p>
                  <p className="text-lg font-medium">{formatDate(user?.lastLogin)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Profile;
