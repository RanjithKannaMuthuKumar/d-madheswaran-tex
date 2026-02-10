import { Link, useLocation } from "wouter";
import { Phone, Menu, X, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { CONTACT_INFO } from "@shared/schema";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/collections", label: "Collections" },
    { href: "/about", label: "Our Story" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground py-1 px-4 text-xs font-medium tracking-wide text-center hidden sm:block">
        PREMIUM QUALITY CHECK LUNGIE MANUFACTURERS • SALEM, TAMIL NADU
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="font-heading text-2xl font-bold text-primary tracking-tight">
              {CONTACT_INFO.brandName}
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest -mt-1">
              Est. Tradition
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${
                  location === link.href
                    ? "text-primary font-semibold"
                    : "text-foreground/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a href={`tel:${CONTACT_INFO.phone1}`} className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-bold">{CONTACT_INFO.phone1}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary transition-colors p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-border animate-in slide-in-from-top-2">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-medium ${
                  location === link.href
                    ? "bg-primary/5 text-primary"
                    : "text-foreground/80 hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border mt-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-3">Contact Us</p>
              <a href={`tel:${CONTACT_INFO.phone1}`} className="block px-3 py-2 text-primary font-bold">
                {CONTACT_INFO.phone1}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
