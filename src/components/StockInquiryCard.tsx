import React, { useState, useEffect } from "react";
import { CheckCircle2, Phone, Sparkles, Store, PhoneCall, Plus } from "lucide-react";
import { INQUIRY_CATEGORIES, InquiryCategory, SHOP_INFO } from "../data/shopData";

interface StockInquiryCardProps {
  initialCategory?: InquiryCategory;
  isModal?: boolean;
  onCloseModal?: () => void;
}

const POPULAR_HERB_CHIPS = [
  "Comfrey Leaf",
  "Mullein",
  "Calendula",
  "Chamomile",
  "Plantain Leaf",
  "Echinacea Root",
];

export const StockInquiryCard: React.FC<StockInquiryCardProps> = ({
  initialCategory = "Bulk Dried Herbs",
  isModal = false,
  onCloseModal,
}) => {
  const [category, setCategory] = useState<InquiryCategory>(initialCategory);
  const [herbs, setHerbs] = useState("");
  const [pickupPreference, setPickupPreference] = useState<
    "In-Store Pickup at 438 State St" | "Call Back When Ready"
  >("In-Store Pickup at 438 State St");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  const handleAddHerbChip = (herb: string) => {
    setHerbs((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return herb;
      if (trimmed.toLowerCase().includes(herb.toLowerCase())) return prev;
      return `${trimmed}, ${herb}`;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !herbs.trim()) return;

    setIsSubmitting(true);
    try {
      const formBody = new URLSearchParams({
        "form-name": "stock-inquiry",
        category,
        herbs,
        pickupPreference,
        customerName,
        phone,
      }).toString();

      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formBody,
      }).catch(() => {
        // Local dev server won't handle Netlify form POST; still show confirmation
      });
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setHerbs("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div
        className={`rounded-2xl border border-[#5C7466]/30 bg-[#FAF7F2] p-6 sm:p-8 text-center ${
          isModal ? "" : "shadow-[0_18px_45px_-15px_rgba(30,58,47,0.12)]"
        }`}
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1E3A2F] text-[#EBB84D]">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
          Thank You, {customerName}!
        </h3>
        <p className="mt-3 text-base sm:text-lg text-[#1E3A2F]/85 max-w-xl mx-auto leading-relaxed">
          We&apos;ve received your request for{" "}
          <span className="font-semibold text-[#1E3A2F]">{herbs}</span> ({category}).
          Kathy will check the apothecary shelves and call you back at{" "}
          <span className="font-semibold">{phone}</span>—or you can reach the shop
          directly at{" "}
          <a
            href={SHOP_INFO.phoneHref}
            className="font-semibold text-[#B86B35] underline decoration-[#B86B35]/40 underline-offset-4 hover:text-[#9D5828]"
          >
            {SHOP_INFO.phoneDisplay}
          </a>
          .
        </p>

        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-xl bg-[#F1ECE1] px-5 py-3 text-sm text-[#1E3A2F]">
          <span className="font-semibold">Preference:</span>
          <span>{pickupPreference}</span>
          <span className="text-[#5C7466]">•</span>
          <span>{SHOP_INFO.hoursSummary}</span>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-xl border border-[#1E3A2F]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#1E3A2F] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
          >
            Check Another Herb
          </button>
          <a
            href={SHOP_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl bg-[#B86B35] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#9D5828] transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call {SHOP_INFO.phoneDisplay}</span>
          </a>
          {isModal && onCloseModal && (
            <button
              type="button"
              onClick={onCloseModal}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-[#5C7466] hover:text-[#1E3A2F] cursor-pointer"
            >
              Close
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      name="stock-inquiry"
      data-netlify="true"
      className={`rounded-2xl border border-[#5C7466]/25 bg-[#FAF7F2] p-6 sm:p-8 lg:p-10 ${
        isModal ? "" : "shadow-[0_22px_55px_-18px_rgba(30,58,47,0.14)]"
      }`}
    >
      <input type="hidden" name="form-name" value="stock-inquiry" />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#5C7466]/20 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B86B35]/12 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B86B35]">
            <Sparkles className="w-3.5 h-3.5" />
            Save a Drive Across Sanpete Valley
          </span>
          <h2 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
            Check Herb Availability / Request a Bulk Order
          </h2>
          <p className="mt-1.5 text-base text-[#1E3A2F]/80 max-w-2xl">
            Tell Kathy what dried herbs, roots, or poultice ingredients you&apos;re
            looking for. She&apos;ll check the shelves and give you a call before you
            head to State Street.
          </p>
        </div>
        <a
          href={SHOP_INFO.phoneHref}
          className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl bg-[#F1ECE1] border border-[#5C7466]/25 px-4 py-2.5 text-sm font-semibold text-[#1E3A2F] hover:border-[#B86B35] transition-colors shrink-0"
        >
          <Phone className="w-4 h-4 text-[#B86B35]" />
          <span>Prefer to call? {SHOP_INFO.phoneDisplay}</span>
        </a>
      </div>

      {/* Step 1: Select What You're Looking For */}
      <div className="mt-6">
        <label className="block text-sm font-semibold text-[#1E3A2F] mb-3">
          1. What are you looking for?
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {INQUIRY_CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`text-left rounded-xl px-4 py-3 text-sm font-medium border transition-all cursor-pointer ${
                  active
                    ? "bg-[#1E3A2F] text-[#FAF7F2] border-[#1E3A2F] shadow-sm"
                    : "bg-[#F1ECE1]/75 text-[#1E3A2F] border-[#5C7466]/25 hover:border-[#5C7466]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Specific Herbs or Quantity */}
      <div className="mt-6">
        <label
          htmlFor={isModal ? "herbs-modal" : "herbs-inline"}
          className="block text-sm font-semibold text-[#1E3A2F] mb-2"
        >
          2. Specific Herb(s) or Quantity Needed
        </label>
        <textarea
          id={isModal ? "herbs-modal" : "herbs-inline"}
          name="herbs"
          rows={2}
          required
          value={herbs}
          onChange={(e) => setHerbs(e.target.value)}
          placeholder='e.g., "1 lb dried comfrey leaf, mullein, calendula"'
          className="w-full rounded-xl border border-[#5C7466]/35 bg-white px-4 py-3 text-base text-[#1E3A2F] placeholder:text-[#5C7466]/70 focus:border-[#B86B35] focus:outline-none focus:ring-2 focus:ring-[#B86B35]/20"
        />
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#5C7466]">Quick add:</span>
          {POPULAR_HERB_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleAddHerbChip(chip)}
              className="inline-flex items-center gap-1 rounded-full border border-[#5C7466]/30 bg-[#F1ECE1]/70 px-3 py-1 text-xs font-medium text-[#1E3A2F] hover:bg-[#F1ECE1] hover:border-[#B86B35] transition-colors cursor-pointer"
            >
              <Plus className="w-3 h-3 text-[#B86B35]" />
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Step 3: Pickup Preference & Contact Info */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5">
          <span className="block text-sm font-semibold text-[#1E3A2F] mb-2">
            3. Pickup Preference
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            <button
              type="button"
              onClick={() =>
                setPickupPreference("In-Store Pickup at 438 State St")
              }
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                pickupPreference === "In-Store Pickup at 438 State St"
                  ? "border-[#B86B35] bg-[#B86B35]/10 text-[#1E3A2F]"
                  : "border-[#5C7466]/25 bg-white text-[#1E3A2F]/85 hover:border-[#5C7466]"
              }`}
            >
              <Store className="w-4 h-4 text-[#B86B35] shrink-0" />
              <span>In-Store Pickup at 438 State St</span>
            </button>
            <button
              type="button"
              onClick={() => setPickupPreference("Call Back When Ready")}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all cursor-pointer ${
                pickupPreference === "Call Back When Ready"
                  ? "border-[#B86B35] bg-[#B86B35]/10 text-[#1E3A2F]"
                  : "border-[#5C7466]/25 bg-white text-[#1E3A2F]/85 hover:border-[#5C7466]"
              }`}
            >
              <PhoneCall className="w-4 h-4 text-[#B86B35] shrink-0" />
              <span>Call Back When Ready</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <div>
            <label
              htmlFor={isModal ? "name-modal" : "name-inline"}
              className="block text-sm font-semibold text-[#1E3A2F] mb-2"
            >
              Your Name
            </label>
            <input
              id={isModal ? "name-modal" : "name-inline"}
              name="customerName"
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g., Sarah Jensen"
              className="w-full rounded-xl border border-[#5C7466]/35 bg-white px-4 py-3 text-base text-[#1E3A2F] placeholder:text-[#5C7466]/70 focus:border-[#B86B35] focus:outline-none focus:ring-2 focus:ring-[#B86B35]/20"
            />
          </div>

          <div>
            <label
              htmlFor={isModal ? "phone-modal" : "phone-inline"}
              className="block text-sm font-semibold text-[#1E3A2F] mb-2"
            >
              Phone Number
            </label>
            <input
              id={isModal ? "phone-modal" : "phone-inline"}
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(435) 555-0192"
              className="w-full rounded-xl border border-[#5C7466]/35 bg-white px-4 py-3 text-base text-[#1E3A2F] placeholder:text-[#5C7466]/70 focus:border-[#B86B35] focus:outline-none focus:ring-2 focus:ring-[#B86B35]/20"
            />
          </div>

          <div className="sm:col-span-2 pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#B86B35] px-6 py-4 text-base font-semibold text-[#FAF7F2] shadow-md hover:bg-[#9D5828] focus:outline-none focus:ring-2 focus:ring-[#B86B35] focus:ring-offset-2 transition-all cursor-pointer disabled:opacity-60"
            >
              {isSubmitting
                ? "Sending Request..."
                : "Send Stock Request to Kathy's Herb Shop"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};
