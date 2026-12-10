import React, { useState, useMemo } from "react";
import { Phone, Menu, X } from "lucide-react";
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
    const day = utahTime.getDay();
    const minutes = utahTime.getHours() * 60 + utahTime.getMinutes();

    if (day >= 1 && day <= 5) {
      const open = minutes >= 10 * 60 && minutes < 18 * 60;
      return {
        isOpen: open,
        label: open ? "Open Today Until 6 PM" : "Opens 10 AM",
      };
    }
    if (day === 6) {
      const open = minutes >= 10 * 60 && minutes < 13 * 60;
      return {
        isOpen: open,
        label: open ? "Open Today Until 1 PM" : "Opens Mon 10 AM",
      };
    }
    return { isOpen: false, label: "Closed Sunday • Opens Mon 10 AM" };
  } catch {
    return { isOpen: true, label: "Mon–Fri 10–6 • Sat 10–1" };
  }
}

const NAV_LINKS = [
  { label: "Shop & Bulk Herbs", href: "#shop-categories" },
  { label: "Why Visit Us", href: "#why-visit" },
  { label: "Reviews", href: "#reviews" },
  { label: "Hours & Map", href: "#hours-map" },
  { label: "FAQ", href: "#faq" },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiryModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const status = useMemo(() => getShopOpenStatus(), []);

  return (
    <header className="sticky top-0 z-40">
      {/* Slim Editorial Utility Strip */}
      <div className="bg-[#1E3A2F] text-[#F1ECE1] text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5">
            <a
              href={SHOP_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#EBB84D] transition-colors"
            >
              438 State St, Mt Pleasant, UT
            </a>
            <span className="text-[#5C7466]">•</span>
            <a href="#reviews" className="hover:text-[#EBB84D] transition-colors">
              5.0★ Rated on Google (24 Reviews)
            </a>
          </div>
          <div className="hidden lg:flex items-center gap-3 text-[#F1ECE1]/90">
            <span>{SHOP_INFO.hoursSummary}</span>
            <span className="text-[#5C7466]">•</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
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

      {/* Airy Glassmorphism Navbar */}
      <nav
        aria-label="Primary Navigation"
        className="bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#5C7466]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B86B35] rounded-lg"
          >
            <span className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#1E3A2F] leading-none">
              Kathy&apos;s Herb Shop
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5C7466] mt-1">
              Mt Pleasant Botanical Apothecary
            </span>
          </a>

          <div className="hidden xl:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1E3A2F]/80 hover:text-[#B86B35] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={SHOP_INFO.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#1E3A2F]/20 px-4 py-2 text-sm font-medium text-[#1E3A2F] hover:bg-[#F1ECE1] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#B86B35]" />
              <span>{SHOP_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={onOpenInquiryModal}
              className="rounded-full bg-[#B86B35] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#9D5828] transition-colors cursor-pointer"
            >
              Check Stock / Ask Kathy
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center rounded-xl p-2 text-[#1E3A2F] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#5C7466]/15 bg-[#FAF7F2] px-4 py-5 space-y-2 shadow-lg">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-base font-medium text-[#1E3A2F] hover:bg-[#F1ECE1]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col sm:flex-row gap-2.5">
              <a
                href={SHOP_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#1E3A2F]/25 bg-[#F1ECE1] px-4 py-3 text-sm font-semibold text-[#1E3A2F]"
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
                className="flex-1 rounded-full bg-[#B86B35] px-4 py-3 text-sm font-semibold text-[#FAF7F2] cursor-pointer"
              >
                Check Stock / Ask Kathy
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
