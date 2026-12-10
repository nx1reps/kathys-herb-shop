import React, { useState, useMemo } from "react";
import { MapPin, Star, Clock, Phone, Menu, X, Search } from "lucide-react";
import { SHOP_INFO } from "../data/shopData";

interface NavbarProps {
  onOpenInquiryModal: () => void;
}

function getShopOpenStatus(): { isOpen: boolean; label: string } {
  try {
    const now = new Date();
    const utahTime = new Date(
      now.toLocaleString("en-US", { timeZone: "America/Denver" })
    );
    const day = utahTime.getDay(); // 0 = Sun, 6 = Sat
    const minutes = utahTime.getHours() * 60 + utahTime.getMinutes();

    if (day >= 1 && day <= 5) {
      const open = minutes >= 10 * 60 && minutes < 18 * 60;
      return {
        isOpen: open,
        label: open ? "Open Now • Until 6 PM" : "Closed • Opens 10 AM",
      };
    }
    if (day === 6) {
      const open = minutes >= 10 * 60 && minutes < 13 * 60;
      return {
        isOpen: open,
        label: open ? "Open Now • Until 1 PM" : "Closed • Opens Mon 10 AM",
      };
    }
    return { isOpen: false, label: "Closed Today • Opens Mon 10 AM" };
  } catch {
    return { isOpen: true, label: "Mon–Fri 10–6 • Sat 10–1" };
  }
}

const NAV_LINKS = [
  { label: "Shop & Bulk Herbs", href: "#shop-categories" },
  { label: "Why Visit Us", href: "#why-visit" },
  { label: "Customer Reviews", href: "#reviews" },
  { label: "Hours & Map", href: "#hours-map" },
  { label: "FAQ", href: "#faq" },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiryModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const status = useMemo(() => getShopOpenStatus(), []);

  return (
    <header className="sticky top-0 z-40">
      {/* Top Utility Bar */}
      <div className="bg-[#1E3A2F] text-[#FAF7F2] text-xs sm:text-sm py-2 px-4 border-b border-[#5C7466]/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-x-5 gap-y-1">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#EBB84D] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#EBB84D] shrink-0" />
              <span>{SHOP_INFO.shortAddress}</span>
            </a>
            <span className="hidden sm:inline text-[#5C7466]">|</span>
            <a
              href="#reviews"
              className="inline-flex items-center gap-1.5 hover:text-[#EBB84D] transition-colors"
            >
              <Star className="w-3.5 h-3.5 fill-[#EBB84D] text-[#EBB84D] shrink-0" />
              <span className="font-medium">
                {SHOP_INFO.rating} Rated on Google ({SHOP_INFO.reviewCount} Reviews)
              </span>
            </a>
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#F1ECE1]">
              <Clock className="w-3.5 h-3.5 text-[#EBB84D] shrink-0" />
              <span>{SHOP_INFO.hoursSummary}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                status.isOpen
                  ? "bg-[#5C7466]/40 text-[#E8F5E9]"
                  : "bg-[#B86B35]/30 text-[#FAF7F2]"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status.isOpen ? "bg-[#81C784]" : "bg-[#EBB84D]"
                }`}
              />
              {status.label}
            </span>
          </div>
        </div>
      </div>

      {/* Main Glassmorphism Navbar */}
      <nav
        aria-label="Primary Navigation"
        className="bg-[#FAF7F2]/92 backdrop-blur-md border-b border-[#5C7466]/20 shadow-xs"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B35] rounded-lg py-1"
          >
            <div className="h-10 w-10 rounded-xl bg-[#1E3A2F] text-[#FAF7F2] flex items-center justify-center shadow-sm group-hover:bg-[#2A4D3F] transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 21V9M12 15C8.5 15 5 12 4.5 7.5C8.5 7.5 11.5 10.5 12 15ZM12 11C15.5 11 19 8 19.5 3.5C15.5 3.5 12.5 6.5 12 11Z"
                  stroke="#EBB84D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1E3A2F] block leading-none">
                Kathy&apos;s Herb Shop
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#5C7466] block mt-0.5">
                Mt Pleasant Apothecary
              </span>
            </div>
          </a>

          {/* Desktop Anchor Links */}
          <div className="hidden xl:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1E3A2F]/85 hover:text-[#B86B35] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={SHOP_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-[#1E3A2F]/25 bg-[#F1ECE1]/70 px-4 py-2.5 text-sm font-semibold text-[#1E3A2F] hover:bg-[#F1ECE1] hover:border-[#1E3A2F]/40 transition-all"
            >
              <Phone className="w-4 h-4 text-[#B86B35]" />
              <span>Call {SHOP_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onOpenInquiryModal}
              className="inline-flex items-center gap-2 rounded-xl bg-[#B86B35] px-4 py-2.5 text-sm font-semibold text-[#FAF7F2] shadow-sm hover:bg-[#9D5828] transition-all cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Check Stock / Ask Kathy</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center rounded-xl border border-[#5C7466]/30 p-2.5 text-[#1E3A2F] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#5C7466]/20 bg-[#FAF7F2] px-4 py-4 space-y-2 shadow-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-base font-medium text-[#1E3A2F] hover:bg-[#F1ECE1] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={SHOP_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#1E3A2F]/25 bg-[#F1ECE1] px-4 py-3 text-sm font-semibold text-[#1E3A2F]"
              >
                <Phone className="w-4 h-4 text-[#B86B35]" />
                <span>Call {SHOP_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiryModal();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#B86B35] px-4 py-3 text-sm font-semibold text-[#FAF7F2] cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>Check Stock / Ask Kathy</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
