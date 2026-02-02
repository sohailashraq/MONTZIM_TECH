import React, { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Zap, Crown } from "lucide-react";
import Button from "./Button";
import { View } from "../hooks/useNavigation";

const Navbar = ({
  navigate,
  currentView,
}: {
  navigate: (view: View, params?: any, scrollToTop?: boolean) => void;
  currentView: View;
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (viewId: string) => {
    setIsMobileMenuOpen(false);
    if (viewId === "about") {
      if (currentView === "home") {
        document
          .getElementById("about")
          ?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("home", { scrollTo: "about" }, false);
      }
    } else {
      navigate(viewId as View);
    }
  };

  const navLinks = [
    { id: "home", label: "خانه" },
    { id: "products", label: "محصولات" },
    { id: "services", label: "خدمات" },
    { id: "about", label: "درباره ما" },
    { id: "contact", label: "تماس" },
    { id: "developer", label: "توسعه‌دهنده" },
  ];

  //

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-obsidian-900/90 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]  border-gold-500/10"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div
          onClick={() => handleNavClick("home")}
          className="cursor-pointer group flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <Zap className="text-obsidian-900" fill="#050505" size={20} />
          </div>
          <span className="text-2xl font-display font-bold tracking-wider text-white">
            MONTZIM
            <span className="text-gradient-gold drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]">
              TECH
            </span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-base font-bold transition-all duration-300 flex items-center gap-2 
                ${
                  currentView === link.id
                    ? "text-gold-400 drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]"
                    : "text-slate-400 hover:text-gold-200"
                }`}
            >
              {link.id === "developer" && (
                <Crown
                  size={14}
                  className={
                    currentView === "developer"
                      ? "text-gold-400"
                      : "text-gold-600"
                  }
                />
              )}
              {link.label}
            </button>
          ))}
          <Button
            variant="primary"
            onClick={() => navigate("products")}
            icon={ShoppingBag}
          >
            فروشگاه
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gold-100 p-2 z-50 relative"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-[100dvh] bg-obsidian-900/95 backdrop-blur-3xl z-40 transform transition-transform duration-300 md:hidden flex flex-col items-center justify-center overflow-hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="w-full h-full flex flex-col items-center justify-center gap-8 p-8 overflow-y-auto">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-2xl font-bold flex items-center gap-2 w-full justify-center py-2 transition-transform active:scale-95
                ${
                  currentView === link.id
                    ? "text-gold-400 drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                    : "text-slate-400 hover:text-white"
                }`}
            >
              {link.id === "developer" && (
                <Crown
                  size={20}
                  className={
                    currentView === "developer"
                      ? "text-gold-400"
                      : "text-slate-500"
                  }
                />
              )}
              {link.label}
            </button>
          ))}
          <div className="pt-4 w-full flex justify-center">
            <Button
              variant="primary"
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate("products");
              }}
              icon={ShoppingBag}
              fullWidth
              className="max-w-xs"
            >
              فروشگاه
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
