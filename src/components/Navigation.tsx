import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileMenuOpen]);

  const navItems = [
    { label: "About Us", href: "#about" },
    { label: "Offerings", href: "#solutions" },
    { label: "Why Us", href: "#why-us" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex flex-col">
              <div
                className={`text-3xl sm:text-4xl md:text-5xl font-agency font-bold leading-tight transition-all duration-300 cursor-pointer hover:scale-105 ${
                  isScrolled
                    ? "bg-gradient-primary bg-clip-text text-transparent"
                    : "text-white"
                }`}
              >
                The Tech Business
              </div>
              <a
                href="https://trimbakinfotech.com/career.html"
                target="_blank"
                rel="noopener noreferrer"
                className={`text-xs sm:text-sm leading-tight mt-0 transition-all duration-300 ${
                  isScrolled ? "text-foreground/80" : "text-gray-300"
                } hover:text-yellow-400 hover:underline`}
              >
                A Unit of Trimbak's InfoTech
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative group px-3 py-2 font-medium transition-all duration-300 ${
                    isScrolled
                      ? "text-foreground hover:text-primary"
                      : "text-white hover:text-primary-light"
                  }`}
                >
                  {item.label}
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></div>
                </button>
              ))}
            </div>

            {/* Mobile/Tablet Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden transition-colors duration-300 ${
                isScrolled
                  ? "text-foreground hover:text-primary"
                  : "text-white hover:text-primary-light"
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex flex-col items-center justify-center space-y-8 animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className="text-2xl font-medium text-foreground hover:text-primary transition-all duration-300"
            >
              {item.label}
            </button>
          ))}


          {/* Close Button (top-right) */}
          <Button
            variant="ghost"
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6"
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
      )}
    </>
  );
};
