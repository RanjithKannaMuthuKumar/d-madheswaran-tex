import { Link } from "wouter";
import { Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";
import { CONTACT_INFO } from "@shared/schema";

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">{CONTACT_INFO.brandName}</h3>
            <p className="text-secondary-foreground/80 mb-6 leading-relaxed">
              {CONTACT_INFO.tagline}. We bring you the finest collection of premium lungies, crafted with tradition and quality check assurance.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-white/10 hover:bg-primary p-2 rounded-full transition-colors duration-200"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-6 text-accent">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "Collections", href: "/collections" },
                { label: "About Us", href: "/about" },
                { label: "Contact Support", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-secondary-foreground/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-lg font-semibold mb-6 text-accent">Contact Information</h4>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-secondary-foreground/60 mb-1">Call Us</p>
                  <a href={`tel:${CONTACT_INFO.phone1}`} className="block font-semibold hover:text-primary transition-colors">
                    +91 {CONTACT_INFO.phone1}
                  </a>
                  <a href={`tel:${CONTACT_INFO.phone2}`} className="block font-semibold hover:text-primary transition-colors">
                    +91 {CONTACT_INFO.phone2}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-secondary-foreground/60 mb-1">Visit Us</p>
                  <p className="font-semibold leading-relaxed">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-secondary-foreground/50">
          <p>© {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
