import { useState, useEffect, useRef } from "react";
import { Menu, User, X, LayoutDashboard, Home, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { SafeImage } from "@/components/ui/safe-image";
import Timer from "./Timer";
import { useUserStore } from "@/stores/userStore";

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user, logout } = useUserStore();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsUserDropdownOpen(false);
      }
    };

    if (isUserDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isUserDropdownOpen]);
  const navItems = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Features",
      href: "#features",
    },
    {
      label: "How It Works",
      href: "#how-it-works",
    },
    {
      label: "Community",
      href: "#community",
    },
    {
      label: "About",
      href: "#about",
    },
  ];

  const handleLogout = () => {
    logout();
    setIsUserDropdownOpen(false);
    navigate("/");
  };

  const handleDashboard = () => {
    setIsUserDropdownOpen(false);
    navigate("/dashboard");
  };

  const handleHome = () => {
    setIsUserDropdownOpen(false);
    navigate("/profile");
  };
  return (
    <div className="relative">
      <nav className="fixed px-4 top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg  shadow-lg">
        <div className="py-2 hidden md:flex items-center justify-center border-y border-electric-blue/30">
          <Timer textAlign="center" />
        </div>

        <div className="w-full max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <SafeImage
                src="/images/spir-logo.png"
                alt="SPiR Logo"
                className="h-10 sm:h-12 md:h-12 w-auto object-contain"
              />
            </div>

            <div className="flex flex-row gap-16">
              {/* Desktop Navigation */}
              <div className="hidden xl:flex items-center space-x-6">
                {navItems.map((item) => (
                  <span
                    key={item.label}
                    // href={item.href}
                    onClick={()=>navigate("/")}
                    className="text-muted-foreground hover:text-electric-blue transition-all duration-300 font-medium text-sm hover:scale-105 relative group whitespace-nowrap"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-electric-blue transition-all duration-300 group-hover:w-full"></span>
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="hidden lg:flex items-center space-x-3">
                {user ? (
                  <div className="relative" ref={dropdownRef}>
                    <div
                      className="flex items-center gap-2 cursor-pointer"
                      onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    >
                      <div className="rounded-full p-2 bg-gray-800 cursor-pointer transition-all ease-in-out hover:bg-gray-900 shadow-lg">
                        <User className="hover:scale-110 transition-all ease-in-out" />
                      </div>
                      <span className="capitalize">{user.name}</span>
                    </div>

                    {/* User Dropdown Menu */}
                    {isUserDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden">
                        <button
                          onClick={handleDashboard}
                          className="w-full px-4 py-3 text-left text-foreground hover:bg-secondary/50 transition-colors flex items-center gap-3"
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          <span>Dashboard</span>
                        </button>
                        <button
                          onClick={handleHome}
                          className="w-full px-4 py-3 text-left text-foreground hover:bg-secondary/50 transition-colors flex items-center gap-3 border-t border-border"
                        >
                          <Home className="w-4 h-4" />
                          <span>Profile</span>
                        </button>
                        <button
                          onClick={handleLogout}
                          className="w-full px-4 py-3 text-left text-red-500 hover:bg-red-500/10 transition-colors flex items-center gap-3 border-t border-border"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => navigate("/sign-in")}
                    className="text-electric-blue hover:text-aqua transition-colors font-medium text-sm whitespace-nowrap"
                  >
                    Sign In
                  </button>
                )}
                <button className="btn-hero px-4 py-2 text-sm font-medium rounded-lg hover:scale-105 transition-all duration-300 whitespace-nowrap">
                  Get Early Access
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="xl:hidden p-2 rounded-lg hover:bg-secondary/50 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-electric-blue" />
              ) : (
                <Menu className="w-6 h-6 text-electric-blue" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="xl:hidden border-t border-electric-blue/20 py-6 animate-fade-in">
              {/* Mobile Timer */}
              <div className="mb-6 px-4">
                <Timer textAlign="center" />
              </div>

              <div className="space-y-1 px-4">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block text-muted-foreground hover:text-electric-blue transition-colors px-4 py-3 rounded-lg hover:bg-secondary/50 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <div className="border-t border-electric-blue/20 pt-4 mt-4 space-y-3">
                  {user ? (
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          navigate("/dashboard");
                          setIsMenuOpen(false);
                        }}
                        className="block w-full text-left text-foreground px-4 py-3 rounded-lg hover:bg-secondary/50 font-medium flex items-center gap-3"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        <span>Dashboard</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate("/");
                          setIsMenuOpen(false);
                        }}
                        className="block w-full text-left text-foreground px-4 py-3 rounded-lg hover:bg-secondary/50 font-medium flex items-center gap-3"
                      >
                        <Home className="w-4 h-4" />
                        <span>Home</span>
                      </button>
                      <button
                        onClick={() => {
                          logout();
                          setIsMenuOpen(false);
                          navigate("/");
                        }}
                        className="block w-full text-left text-red-500 px-4 py-3 rounded-lg hover:bg-red-500/10 font-medium flex items-center gap-3"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        navigate("/sign-in");
                        setIsMenuOpen(false);
                      }}
                      className="block w-full text-left text-electric-blue px-4 py-3 font-medium"
                    >
                      Sign In
                    </button>
                  )}
                  <button className="btn-hero w-full px-4 py-3">
                    Get Early Access
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};
