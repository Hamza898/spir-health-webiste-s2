import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SafeImage } from "@/components/ui/safe-image";
import Timer from "./Timer";
export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = [
    {
      label: "Home",
      href: "#home",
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
                src="/lovable-uploads/21fb771b-0934-45d4-b2a1-1bc1ea36e197.png"
                alt="SPiR Logo"
                className="h-10 sm:h-12 md:h-10 w-auto object-contain"
              />
            </div>

            <div className="flex flex-row gap-16">
              {/* Desktop Navigation */}
              <div className="hidden xl:flex items-center space-x-6">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-muted-foreground hover:text-electric-blue transition-all duration-300 font-medium text-sm hover:scale-105 relative group whitespace-nowrap"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-electric-blue transition-all duration-300 group-hover:w-full"></span>
                  </a>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="hidden lg:flex items-center space-x-3">
                <button className="text-electric-blue hover:text-aqua transition-colors font-medium text-sm whitespace-nowrap">
                  Sign In
                </button>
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
                  <button className="block w-full text-left text-electric-blue px-4 py-3 font-medium">
                    Sign In
                  </button>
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
