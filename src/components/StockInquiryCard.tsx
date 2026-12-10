import React, { useState, useEffect } from "react";
import { CheckCircle2, Phone } from "lucide-react";
import { INQUIRY_CATEGORIES, InquiryCategory, SHOP_INFO } from "../data/shopData";

interface StockInquiryCardProps {
  initialCategory?: InquiryCategory;
  isModal?: boolean;
  onCloseModal?: () => void;
}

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
      }).catch(() => {});
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-[#FAF7F2] border border-[#5C7466]/20 p-8 sm:p-12 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1E3A2F] text-[#EBB84D]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-display text-3xl font-semibold text-[#1E3A2F]">
          Thank You, {customerName}
        </h3>
        <p className="mt-3 text-base sm:text-lg text-[#1E3A2F]/80 max-w-lg mx-auto leading-relaxed">
          Kathy will check the shelves for{" "}
          <span className="font-semibold text-[#1E3A2F]">{herbs}</span> and
          call you back at <span className="font-semibold">{phone}</span>, or
          you can call the shop directly at{" "}
          <a
            href={SHOP_INFO.phoneHref}
            className="font-semibold text-[#B86B35] underline underline-offset-4"
          >
            {SHOP_INFO.phoneDisplay}
          </a>
          .
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setHerbs("");
              setSubmitted(false);
            }}
            className="rounded-full border border-[#1E3A2F]/25 px-5 py-2.5 text-sm font-medium text-[#1E3A2F] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
          >
            Check Another Herb
          </button>
          {isModal && onCloseModal && (
            <button
              type="button"
              onClick={onCloseModal}
              className="rounded-full bg-[#1E3A2F] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] cursor-pointer"
            >
              Done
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
      className={`rounded-2xl bg-[#FAF7F2] border border-[#5C7466]/20 ${
        isModal ? "p-7 sm:p-10" : "p-7 sm:p-10 lg:p-12"
      }`}
    >
      <input type="hidden" name="form-name" value="stock-inquiry" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Calm Editorial Intro Column */}
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B86B35]">
            Save a Drive Across Sanpete Valley
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F] leading-[1.15]">
            Check Herb Availability{" "}
            <span className="italic font-normal text-[#5C7466]">
              or Request a Bulk Order
            </span>
          </h2>
          <p className="text-base text-[#1E3A2F]/80 leading-relaxed">
            Looking for a specific dried root, bulk leaf, or poultice
            ingredient? Send a quick note and Kathy will check the jars and call
            you back.
          </p>
          <div className="pt-2">
            <a
              href={SHOP_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B86B35] hover:text-[#9D5828] transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Or call the shop: {SHOP_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Clean, Uncluttered Form Column */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={isModal ? "cat-modal" : "cat-inline"}
                className="block text-sm font-medium text-[#1E3A2F] mb-1.5"
              >
                What are you looking for?
              </label>
              <select
                id={isModal ? "cat-modal" : "cat-inline"}
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as InquiryCategory)}
                className="w-full rounded-xl border border-[#5C7466]/30 bg-white px-4 py-3 text-base text-[#1E3A2F] focus:border-[#B86B35] focus:outline-none"
              >
                {INQUIRY_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={isModal ? "pickup-modal" : "pickup-inline"}
                className="block text-sm font-medium text-[#1E3A2F] mb-1.5"
              >
                Pickup Preference
              </label>
              <select
                id={isModal ? "pickup-modal" : "pickup-inline"}
                name="pickupPreference"
                value={pickupPreference}
                onChange={(e) =>
                  setPickupPreference(
                    e.target.value as
                      | "In-Store Pickup at 438 State St"
                      | "Call Back When Ready"
                  )
                }
                className="w-full rounded-xl border border-[#5C7466]/30 bg-white px-4 py-3 text-base text-[#1E3A2F] focus:border-[#B86B35] focus:outline-none"
              >
                <option value="In-Store Pickup at 438 State St">
                  In-Store Pickup at 438 State St
                </option>
                <option value="Call Back When Ready">
                  Call Back When Ready
                </option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor={isModal ? "herbs-modal" : "herbs-inline"}
              className="block text-sm font-medium text-[#1E3A2F] mb-1.5"
            >
              Specific Herb(s) or Quantity Needed
            </label>
            <textarea
              id={isModal ? "herbs-modal" : "herbs-inline"}
              name="herbs"
              rows={2}
              required
              value={herbs}
              onChange={(e) => setHerbs(e.target.value)}
              placeholder='e.g., "1 lb dried comfrey leaf, mullein, calendula"'
              className="w-full rounded-xl border border-[#5C7466]/30 bg-white px-4 py-3 text-base text-[#1E3A2F] placeholder:text-[#5C7466]/65 focus:border-[#B86B35] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={isModal ? "name-modal" : "name-inline"}
                className="block text-sm font-medium text-[#1E3A2F] mb-1.5"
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
                placeholder="Your name"
                className="w-full rounded-xl border border-[#5C7466]/30 bg-white px-4 py-3 text-base text-[#1E3A2F] placeholder:text-[#5C7466]/65 focus:border-[#B86B35] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor={isModal ? "phone-modal" : "phone-inline"}
                className="block text-sm font-medium text-[#1E3A2F] mb-1.5"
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
                className="w-full rounded-xl border border-[#5C7466]/30 bg-white px-4 py-3 text-base text-[#1E3A2F] placeholder:text-[#5C7466]/65 focus:border-[#B86B35] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto rounded-full bg-[#B86B35] px-8 py-3.5 text-base font-semibold text-[#FAF7F2] hover:bg-[#9D5828] transition-colors cursor-pointer disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Stock Request to Kathy"}
          </button>
        </div>
      </div>
    </form>
  );
};
