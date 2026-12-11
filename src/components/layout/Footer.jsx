import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

/**
 * Footer Component
 * Minimalist Luxury E-Commerce Footer for PATINA Atelier
 * - Top: Brand identity & Single-line Archival Registry (Newsletter)
 * - Middle: 4-Column Editorial Directory (Collections, Client Care, The Atelier, Legal)
 * - Bottom: Copyright, Edition Manifesto & Region/Currency
 */
export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <footer className="relative w-full bg-black text-white border-t border-neutral-900 select-text overflow-hidden">
      {/* 1. Top Section: Brand Identity & Private Archival Registry */}
      <div className="w-full max-w-[1750px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20 border-b border-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start lg:items-center">
          {/* Brand Presentation */}
          <div className="lg:col-span-5 text-left">
            <span className="font-serif text-3xl sm:text-4xl font-semibold tracking-monumental uppercase text-white block">
              PATINA
            </span>
            <span className="font-sans text-[10px] sm:text-[11px] font-medium tracking-monumental uppercase text-neutral-400 mt-2 block">
              HIGH-FASHION LEATHERCRAFT • ARCHIVAL ATELIER
            </span>
            <p className="font-sans text-xs sm:text-[13px] text-neutral-400 leading-relaxed max-w-md mt-4">
              Permanent outerwear, sculptural eyewear, and handcrafted leather companions sculpted from Tuscan vegetable-tanned hides.
            </p>
          </div>

          {/* Private Registry (Newsletter) */}
          <div className="lg:col-span-7 lg:pl-10 text-left">
            <span className="font-sans text-[10px] sm:text-[11px] font-semibold tracking-luxury uppercase text-white block">
              THE PRIVATE ARCHIVE REGISTRY
            </span>
            <p className="font-sans text-xs text-neutral-400 mt-1 mb-5">
              Receive confidential invitations to unlisted archival capsules, trunk shows, and private atelier showings.
            </p>

            <form onSubmit={handleSubmit} className="relative max-w-lg">
              <div className="relative flex items-center border-b border-neutral-700 focus-within:border-white transition-colors duration-300">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL FOR PRIVATE PREVIEWS"
                  required
                  className="w-full bg-transparent py-3 pr-10 font-sans text-xs tracking-wider uppercase text-white placeholder:text-neutral-600 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to Private Registry"
                  className="absolute right-0 p-2 text-neutral-400 hover:text-white transition-colors duration-200 focus:outline-none"
                >
                  {subscribed ? (
                    <Check size={16} className="text-white" />
                  ) : (
                    <ArrowRight size={16} />
                  )}
                </button>
              </div>
              {subscribed && (
                <p className="absolute -bottom-6 left-0 font-sans text-[10px] tracking-wider uppercase text-neutral-300 animate-fadeIn">
                  Invitation recorded. Discretion assured.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* 2. Middle Section: 4-Column Luxury Directory */}
      <div className="w-full max-w-[1750px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20 border-b border-neutral-900">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-14 text-left">
          {/* Column 01: Collections */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-luxury uppercase text-white mb-5">
              01 / COLLECTIONS
            </h4>
            <ul className="space-y-3 font-sans text-xs text-neutral-400">
              <li>
                <a href="#ready-to-wear" className="hover:text-white transition-colors duration-200">
                  Ready to Wear
                </a>
              </li>
              <li>
                <a href="#leather-goods" className="hover:text-white transition-colors duration-200">
                  Leather Goods
                </a>
              </li>
              <li>
                <a href="#eyewear-capsule" className="hover:text-white transition-colors duration-200">
                  Eyewear Capsule
                </a>
              </li>
              <li>
                <a href="#archive-rail" className="hover:text-white transition-colors duration-200">
                  Archival 3D Rail
                </a>
              </li>
              <li>
                <a href="#atelier-section" className="hover:text-white transition-colors duration-200">
                  Bespoke Commissions
                </a>
              </li>
            </ul>
          </div>

          {/* Column 02: Client Care */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-luxury uppercase text-white mb-5">
              02 / CLIENT CARE
            </h4>
            <ul className="space-y-3 font-sans text-xs text-neutral-400">
              <li>
                <a href="#contact" className="hover:text-white transition-colors duration-200">
                  Private Salon Booking
                </a>
              </li>
              <li>
                <a href="#size-guide" className="hover:text-white transition-colors duration-200">
                  Silhouette & Sizing
                </a>
              </li>
              <li>
                <a href="#shipping" className="hover:text-white transition-colors duration-200">
                  Complimentary Shipping
                </a>
              </li>
              <li>
                <a href="#care" className="hover:text-white transition-colors duration-200">
                  Patina Leather Conditioning
                </a>
              </li>
              <li>
                <a href="#authenticity" className="hover:text-white transition-colors duration-200">
                  Certificate of Authenticity
                </a>
              </li>
            </ul>
          </div>

          {/* Column 03: The Atelier */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-luxury uppercase text-white mb-5">
              03 / THE ATELIER
            </h4>
            <ul className="space-y-3 font-sans text-xs text-neutral-400">
              <li>
                <a href="#heritage" className="hover:text-white transition-colors duration-200">
                  The Patina Philosophy
                </a>
              </li>
              <li>
                <a href="#tuscany" className="hover:text-white transition-colors duration-200">
                  Tuscan Veg-Tan Provenance
                </a>
              </li>
              <li>
                <a href="#hardware" className="hover:text-white transition-colors duration-200">
                  Hand-Cast Brass Metallurgy
                </a>
              </li>
              <li>
                <a href="#editions" className="hover:text-white transition-colors duration-200">
                  Numbered Archive (001–100)
                </a>
              </li>
              <li>
                <a href="#sustainability" className="hover:text-white transition-colors duration-200">
                  Decade-Long Longevity
                </a>
              </li>
            </ul>
          </div>

          {/* Column 04: Legal & House */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-luxury uppercase text-white mb-5">
              04 / GOVERNANCE
            </h4>
            <ul className="space-y-3 font-sans text-xs text-neutral-400">
              <li>
                <a href="#privacy" className="hover:text-white transition-colors duration-200">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-white transition-colors duration-200">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#cookies" className="hover:text-white transition-colors duration-200">
                  Cookie Preferences
                </a>
              </li>
              <li>
                <a href="#intellectual-property" className="hover:text-white transition-colors duration-200">
                  Archival IP & Patents
                </a>
              </li>
              <li>
                <a href="#discretion" className="hover:text-white transition-colors duration-200">
                  Client Discretion Protocol
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. Bottom Bar: Legal Copyright, Manifesto & Region */}
      <div className="w-full max-w-[1750px] mx-auto px-6 sm:px-10 lg:px-14 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10px] text-neutral-500 tracking-wider uppercase">
          {/* Copyright */}
          <div>
            © {new Date().getFullYear()} PATINA ATELIER. ALL RIGHTS RESERVED.
          </div>

          {/* Manifesto Tag */}
          <div className="hidden md:block tracking-monumental text-neutral-600">
            DESIGNED FOR PERMANENCE • LIMITED EDITIONS OF 100
          </div>

          {/* Currency / Region */}
          <div className="flex items-center gap-4">
            <span className="text-neutral-400">VIETNAM • VND</span>
            <span className="text-neutral-700">|</span>
            <span className="text-neutral-400">EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
