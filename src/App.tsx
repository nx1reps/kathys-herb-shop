import React, { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  Star,
  Leaf,
  Sprout,
  HeartHandshake,
  Scale,
  CupSoda,
  Droplets,
  Sparkles,
  ChevronDown,
  ExternalLink,
  Clock,
  X,
  ArrowRight,
  Check,
  Navigation,
} from "lucide-react";
import { Navbar } from "./components/Navbar";
import {
  HeroApothecaryIllustration,
  BotanicalDivider,
} from "./components/ApothecaryArtwork";
import { StockInquiryCard } from "./components/StockInquiryCard";
import {
  SHOP_INFO,
  BOTANICAL_CATEGORIES,
  BotanicalCategory,
  WHY_LOVE_ITEMS,
  CUSTOMER_REVIEWS,
  PREPARATION_TABS,
  FAQ_ITEMS,
  InquiryCategory,
} from "./data/shopData";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "bulk-dried-herbs": <Scale className="w-6 h-6" />,
  "rare-local-botanicals": <Sprout className="w-6 h-6" />,
  "poultice-topical": <Leaf className="w-6 h-6" />,
  "loose-leaf-teas": <CupSoda className="w-6 h-6" />,
  "tinctures-extracts": <Droplets className="w-6 h-6" />,
  "friendly-guidance": <HeartHandshake className="w-6 h-6" />,
};

export function App() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [modalInitialCategory, setModalInitialCategory] =
    useState<InquiryCategory>("Bulk Dried Herbs");
  const [selectedShelf, setSelectedShelf] = useState<BotanicalCategory | null>(
    null
  );
  const [activePrepTab, setActivePrepTab] = useState(PREPARATION_TABS[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Subtle scroll-reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close drawers/modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setInquiryModalOpen(false);
        setSelectedShelf(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openModalWithCategory = (category: InquiryCategory = "Bulk Dried Herbs") => {
    setModalInitialCategory(category);
    setSelectedShelf(null);
    setInquiryModalOpen(true);
  };

  const currentPrep =
    PREPARATION_TABS.find((t) => t.id === activePrepTab) || PREPARATION_TABS[0];

  return (
    <div id="top" className="min-h-screen bg-parchment-texture pb-20 md:pb-0">
      <Navbar onOpenInquiryModal={() => openModalWithCategory("Bulk Dried Herbs")} />

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#B86B35]/30 bg-[#F1ECE1] px-4 py-1.5 text-sm font-semibold text-[#1E3A2F] shadow-2xs">
                  <Star className="w-4 h-4 fill-[#B86B35] text-[#B86B35]" />
                  <span>5.0★ Local Apothecary in Mt Pleasant, UT</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-[#1E3A2F] leading-[1.12]">
                  Time-Tested Herbs, Locally Sourced Botanicals &amp; Friendly
                  Guidance.
                </h1>

                <p className="text-lg sm:text-xl text-[#1E3A2F]/82 leading-relaxed max-w-2xl">
                  From everyday culinary and medicinal staples to hard-to-find
                  bulk herbs sourced locally, Kathy&apos;s Herb Shop stocks
                  quality natural remedies right on State Street.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                  <a
                    href={SHOP_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#B86B35] px-6 py-4 text-base font-semibold text-[#FAF7F2] shadow-md hover:bg-[#9D5828] transition-all"
                  >
                    <MapPin className="w-5 h-5" />
                    <span>Get Directions to 438 State St</span>
                  </a>
                  <a
                    href={SHOP_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-[#1E3A2F]/25 bg-[#FAF7F2] px-6 py-4 text-base font-semibold text-[#1E3A2F] hover:bg-[#F1ECE1] hover:border-[#1E3A2F]/45 transition-all"
                  >
                    <Phone className="w-5 h-5 text-[#B86B35]" />
                    <span>Call {SHOP_INFO.phoneDisplay}</span>
                  </a>
                </div>

                {/* 4-Pillar Trust Bar */}
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      icon: <Star className="w-4 h-4 fill-[#B86B35] text-[#B86B35]" />,
                      text: "5.0★ Google Rating (24 Reviews)",
                    },
                    {
                      icon: <Scale className="w-4 h-4 text-[#1E3A2F]" />,
                      text: "Rare & Bulk Herbs in Stock",
                    },
                    {
                      icon: <Sprout className="w-4 h-4 text-[#1E3A2F]" />,
                      text: "Locally Sourced Botanicals",
                    },
                    {
                      icon: <HeartHandshake className="w-4 h-4 text-[#B86B35]" />,
                      text: "Warm, Knowledgeable Service",
                    },
                  ].map((pillar) => (
                    <div
                      key={pillar.text}
                      className="flex items-center gap-2.5 rounded-xl border border-[#5C7466]/20 bg-[#F1ECE1]/70 px-3.5 py-2.5 text-sm font-medium text-[#1E3A2F]"
                    >
                      <span className="shrink-0">{pillar.icon}</span>
                      <span>{pillar.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Apothecary Artwork */}
              <div className="lg:col-span-6">
                <HeroApothecaryIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE STOCK INQUIRY WIDGET */}
        <section id="check-stock" className="pb-16 sm:pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <StockInquiryCard />
          </div>
        </section>

        {/* WHAT'S ON THE SHELVES (6 BOTANICAL CATEGORY CARDS) */}
        <section
          id="shop-categories"
          className="py-16 sm:py-24 bg-[#F1ECE1]/70 border-y border-[#5C7466]/15"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto reveal">
              <BotanicalDivider />
              <span className="mt-2 inline-block text-xs font-semibold uppercase tracking-widest text-[#B86B35]">
                Explore the Apothecary
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F]">
                What&apos;s on the Shelves
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#1E3A2F]/80">
                Select any category below to peek inside our apothecary jars and
                see what Kathy keeps stocked on State Street.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BOTANICAL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedShelf(cat)}
                  className="reveal group text-left rounded-2xl border border-[#5C7466]/25 bg-[#FAF7F2] p-7 shadow-xs hover:shadow-md hover:border-[#B86B35]/50 transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="h-12 w-12 rounded-xl bg-[#1E3A2F] text-[#EBB84D] flex items-center justify-center group-hover:bg-[#B86B35] group-hover:text-[#FAF7F2] transition-colors">
                        {CATEGORY_ICONS[cat.id]}
                      </div>
                      <span className="rounded-full bg-[#F1ECE1] border border-[#5C7466]/20 px-3 py-1 text-xs font-semibold text-[#5C7466]">
                        {cat.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold text-[#1E3A2F] group-hover:text-[#B86B35] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-base text-[#1E3A2F]/80 leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#5C7466]/15 flex items-center justify-between text-sm font-semibold text-[#B86B35]">
                    <span>View Shelf Examples</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* WHY SANPETE COUNTY LOVES KATHY'S */}
        <section id="why-visit" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 reveal">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#B86B35]">
                  Small-Town Utah Hospitality
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F] leading-tight">
                  Why Sanpete County Loves Kathy&apos;s
                </h2>
                <p className="mt-4 text-base sm:text-lg text-[#1E3A2F]/80 leading-relaxed">
                  Neighbors from Mt Pleasant, Ephraim, Fairview, and across the
                  valley stop by State Street because a real local apothecary
                  offers something an online warehouse never can: fresh bulk
                  herbs you can see and smell, plus honest guidance from someone
                  who knows them well.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={SHOP_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1E3A2F] px-5 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#2A4D3F] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#EBB84D]" />
                    <span>Call {SHOP_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openModalWithCategory("General Guidance")}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1E3A2F]/25 bg-[#F1ECE1] px-5 py-3 text-sm font-semibold text-[#1E3A2F] hover:border-[#B86B35] transition-colors cursor-pointer"
                  >
                    <span>Ask Kathy a Question</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                {WHY_LOVE_ITEMS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="reveal rounded-2xl border border-[#5C7466]/20 bg-[#F1ECE1]/75 p-6 sm:p-7 flex gap-5 items-start"
                  >
                    <div className="h-11 w-11 rounded-xl bg-[#1E3A2F] text-[#EBB84D] font-display text-lg font-semibold flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#1E3A2F]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-base text-[#1E3A2F]/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VERIFIED 5.0★ CUSTOMER REVIEWS SHOWCASE */}
        <section
          id="reviews"
          className="py-16 sm:py-24 bg-[#1E3A2F] text-[#FAF7F2]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto reveal">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2]/10 border border-[#EBB84D]/40 px-4 py-1.5 text-sm font-semibold text-[#EBB84D]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#EBB84D] text-[#EBB84D]" />
                ))}
                <span className="ml-1.5 text-[#FAF7F2]">
                  5.0★ Google Rating (24 Reviews)
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#FAF7F2]">
                Trusted by Neighbors Across Sanpete Valley
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#F1ECE1]/85">
                Every single review on Google is a 5-star endorsement of Kathy&apos;s
                selection, local herbs, and warm care.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.quote}
                  className="reveal rounded-2xl border border-[#5C7466]/40 bg-[#FAF7F2]/[0.06] p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-[#EBB84D] text-[#EBB84D]"
                          />
                        ))}
                      </div>
                      <span className="rounded-full bg-[#B86B35]/25 px-3 py-0.5 text-xs font-semibold text-[#F1ECE1]">
                        {review.highlight}
                      </span>
                    </div>
                    <blockquote className="font-display text-xl leading-relaxed text-[#FAF7F2]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <p className="mt-6 pt-4 border-t border-[#5C7466]/30 text-sm font-medium text-[#F1ECE1]/80">
                    — {review.author}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE "COMMON HERBAL PREPARATIONS" EXPLORER TABS */}
        <section id="preparations" className="py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B86B35]">
                At-Home Apothecary Guide
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F]">
                Common Herbal Preparations
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[#1E3A2F]/80">
                Simple, traditional ways our customers put bulk dried herbs to
                work in their own kitchens and homes.
              </p>
            </div>

            {/* Tab Buttons */}
            <div
              role="tablist"
              aria-label="Herbal preparation methods"
              className="mt-10 flex flex-wrap justify-center gap-2.5"
            >
              {PREPARATION_TABS.map((tab) => {
                const isActive = tab.id === activePrepTab;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActivePrepTab(tab.id)}
                    className={`rounded-xl px-4 py-3 text-sm sm:text-base font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#1E3A2F] text-[#FAF7F2] shadow-sm"
                        : "bg-[#F1ECE1] text-[#1E3A2F] border border-[#5C7466]/25 hover:border-[#B86B35]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Active Tab Panel */}
            <div
              role="tabpanel"
              className="mt-6 rounded-2xl border border-[#5C7466]/25 bg-[#F1ECE1]/70 p-6 sm:p-9"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B86B35]">
                    {currentPrep.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]">
                    {currentPrep.label}
                  </h3>
                  <p className="mt-3 text-base text-[#1E3A2F]/85 leading-relaxed">
                    {currentPrep.description}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {currentPrep.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A2F] text-xs font-bold text-[#EBB84D]">
                          {i + 1}
                        </span>
                        <span className="text-base text-[#1E3A2F]/90">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-[#5C7466]/20 bg-[#FAF7F2] p-6">
                  <h4 className="font-display text-lg font-semibold text-[#1E3A2F]">
                    Popular Herbs for This Method
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {currentPrep.popularHerbs.map((herb) => (
                      <span
                        key={herb}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#F1ECE1] border border-[#5C7466]/20 px-3 py-1.5 text-sm font-medium text-[#1E3A2F]"
                      >
                        <Leaf className="w-3.5 h-3.5 text-[#5C7466]" />
                        {herb}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 pt-5 border-t border-[#5C7466]/15">
                    <p className="text-sm text-[#1E3A2F]/80 mb-3">
                      Need help picking the right herbs or quantities?
                    </p>
                    <button
                      type="button"
                      onClick={() => openModalWithCategory("Bulk Dried Herbs")}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#B86B35] px-4 py-3 text-sm font-semibold text-[#FAF7F2] hover:bg-[#9D5828] transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Check Stock with Kathy</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STORE HOURS, DIRECTIONS & FAQ */}
        <section
          id="hours-map"
          className="py-16 sm:py-24 bg-[#F1ECE1]/80 border-t border-[#5C7466]/20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Location & Hours Card */}
              <div className="lg:col-span-6 reveal">
                <div className="rounded-2xl border border-[#5C7466]/25 bg-[#FAF7F2] p-7 sm:p-9 shadow-sm h-full flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#B86B35]">
                      Visit the Shop
                    </span>
                    <h2 className="mt-2 font-display text-3xl font-semibold text-[#1E3A2F]">
                      Hours &amp; State Street Location
                    </h2>

                    <div className="mt-6 space-y-4">
                      <div className="flex items-start gap-3.5">
                        <div className="h-10 w-10 rounded-xl bg-[#F1ECE1] flex items-center justify-center text-[#B86B35] shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#5C7466] uppercase tracking-wider">
                            Address
                          </p>
                          <p className="text-lg font-semibold text-[#1E3A2F]">
                            {SHOP_INFO.address}
                          </p>
                          <p className="text-sm text-[#1E3A2F]/75">
                            Right on State Street in {SHOP_INFO.county}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <div className="h-10 w-10 rounded-xl bg-[#F1ECE1] flex items-center justify-center text-[#B86B35] shrink-0">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#5C7466] uppercase tracking-wider">
                            Phone
                          </p>
                          <a
                            href={SHOP_INFO.phoneHref}
                            className="text-lg font-semibold text-[#B86B35] hover:text-[#9D5828] underline decoration-[#B86B35]/40 underline-offset-4"
                          >
                            {SHOP_INFO.phoneDisplay}
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Hours Table */}
                    <div className="mt-7 rounded-xl border border-[#5C7466]/20 bg-[#F1ECE1]/70 p-5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#1E3A2F] mb-3">
                        <Clock className="w-4 h-4 text-[#B86B35]" />
                        <span>Shop Hours</span>
                      </div>
                      <dl className="divide-y divide-[#5C7466]/15 text-base">
                        {SHOP_INFO.hours.map((row) => (
                          <div
                            key={row.day}
                            className="py-2.5 flex items-center justify-between gap-4"
                          >
                            <dt className="font-medium text-[#1E3A2F]">
                              {row.day}
                            </dt>
                            <dd
                              className={`font-semibold ${
                                row.isClosed
                                  ? "text-[#B86B35]"
                                  : "text-[#1E3A2F]"
                              }`}
                            >
                              {row.time}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  {/* Interactive Map Card + Open in Google Maps */}
                  <div className="mt-7 rounded-2xl border border-[#5C7466]/25 bg-[#E8E1D3] p-5 relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="font-display text-lg font-semibold text-[#1E3A2F]">
                          Mt Pleasant, Utah • State Street
                        </p>
                        <p className="text-sm text-[#1E3A2F]/80">
                          Easy roadside parking right outside 438 State St.
                        </p>
                      </div>
                      <a
                        href={SHOP_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B86B35] px-5 py-3 text-sm font-semibold text-[#FAF7F2] shadow-sm hover:bg-[#9D5828] transition-colors shrink-0"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Practical FAQs */}
              <div id="faq" className="lg:col-span-6 reveal">
                <div className="rounded-2xl border border-[#5C7466]/25 bg-[#FAF7F2] p-7 sm:p-9 shadow-sm h-full">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#B86B35]">
                    Good to Know Before You Visit
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#1E3A2F]">
                    Frequently Asked Questions
                  </h2>

                  <div className="mt-6 space-y-3">
                    {FAQ_ITEMS.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={faq.question}
                          className="rounded-xl border border-[#5C7466]/25 bg-[#F1ECE1]/60 overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setOpenFaqIndex(isOpen ? null : idx)
                            }
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-base sm:text-lg text-[#1E3A2F] hover:bg-[#F1ECE1] transition-colors cursor-pointer"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`w-5 h-5 text-[#B86B35] shrink-0 transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 pt-1 text-base text-[#1E3A2F]/85 leading-relaxed">
                              {faq.answer}{" "}
                              {idx === 2 && (
                                <a
                                  href={SHOP_INFO.phoneHref}
                                  className="font-semibold text-[#B86B35] underline underline-offset-4"
                                >
                                  Call {SHOP_INFO.phoneDisplay}
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1E3A2F] text-[#FAF7F2] py-10 px-4 sm:px-6 lg:px-8 border-t border-[#5C7466]/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-semibold text-[#FAF7F2]">
              {SHOP_INFO.name}
            </p>
            <p className="mt-1 text-sm text-[#F1ECE1]/85">
              {SHOP_INFO.address} •{" "}
              <a
                href={SHOP_INFO.phoneHref}
                className="underline decoration-[#EBB84D]/50 underline-offset-4 hover:text-[#EBB84D]"
              >
                {SHOP_INFO.phoneDisplay}
              </a>
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#F1ECE1]/75 max-w-xl leading-relaxed">
            <strong>Herbal Wellness Note:</strong> Traditional herbal
            information shared here is for educational purposes only and is not
            intended to diagnose, treat, cure, or prevent any disease. Consult a
            qualified healthcare professional regarding personal health
            decisions.
          </p>
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#5C7466]/30 px-3 py-2.5 shadow-[0_-8px_25px_rgba(30,58,47,0.12)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={SHOP_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E3A2F] px-3 py-3 text-sm font-semibold text-[#FAF7F2]"
          >
            <Phone className="w-4 h-4 text-[#EBB84D]" />
            <span>Call {SHOP_INFO.phoneDisplay}</span>
          </a>
          <a
            href={SHOP_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B86B35] px-3 py-3 text-sm font-semibold text-[#FAF7F2]"
          >
            <Navigation className="w-4 h-4" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      {/* BOTANICAL SHELF DETAIL DRAWER */}
      {selectedShelf && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1E3A2F]/45 backdrop-blur-xs"
          onClick={() => setSelectedShelf(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="shelf-drawer-title"
        >
          <div
            className="w-full max-w-md bg-[#FAF7F2] h-full overflow-y-auto p-6 sm:p-8 shadow-2xl border-l border-[#5C7466]/25 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#5C7466]/20 pb-4">
                <span className="rounded-full bg-[#F1ECE1] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#B86B35]">
                  {selectedShelf.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedShelf(null)}
                  className="rounded-xl p-2 text-[#1E3A2F] hover:bg-[#F1ECE1] cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 h-12 w-12 rounded-xl bg-[#1E3A2F] text-[#EBB84D] flex items-center justify-center">
                {CATEGORY_ICONS[selectedShelf.id]}
              </div>

              <h3
                id="shelf-drawer-title"
                className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#1E3A2F]"
              >
                {selectedShelf.title}
              </h3>
              <p className="mt-3 text-base text-[#1E3A2F]/85 leading-relaxed">
                {selectedShelf.drawerNote}
              </p>

              <div className="mt-6">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-[#5C7466]">
                  Examples You&apos;ll Find on Our Shelves
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedShelf.examples.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-center gap-2.5 rounded-xl bg-[#F1ECE1]/70 px-4 py-2.5 text-base font-medium text-[#1E3A2F]"
                    >
                      <Check className="w-4 h-4 text-[#B86B35] shrink-0" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#5C7466]/20 space-y-3">
              <button
                type="button"
                onClick={() =>
                  openModalWithCategory(selectedShelf.inquiryCategory)
                }
                className="w-full rounded-xl bg-[#B86B35] px-5 py-3.5 text-base font-semibold text-[#FAF7F2] hover:bg-[#9D5828] transition-colors cursor-pointer"
              >
                Check Stock in This Category
              </button>
              <a
                href={SHOP_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#1E3A2F]/25 bg-[#F1ECE1] px-5 py-3 text-sm font-semibold text-[#1E3A2F]"
              >
                <Phone className="w-4 h-4 text-[#B86B35]" />
                <span>Call Kathy: {SHOP_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CHECK STOCK / ASK KATHY MODAL */}
      {inquiryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E3A2F]/55 backdrop-blur-xs overflow-y-auto"
          onClick={() => setInquiryModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Check Herb Availability"
        >
          <div
            className="relative w-full max-w-4xl my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setInquiryModalOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-xl bg-[#F1ECE1] p-2 text-[#1E3A2F] hover:bg-[#E6DEC9] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <StockInquiryCard
              initialCategory={modalInitialCategory}
              isModal
              onCloseModal={() => setInquiryModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
