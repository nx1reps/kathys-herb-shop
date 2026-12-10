import { useState, useEffect } from "react";
import {
  MapPin,
  Phone,
  Star,
  ChevronDown,
  ExternalLink,
  X,
  ArrowRight,
  Check,
  Navigation,
} from "lucide-react";
import { Navbar } from "./components/Navbar";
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

export function App() {
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [modalInitialCategory, setModalInitialCategory] =
    useState<InquiryCategory>("Bulk Dried Herbs");
  const [selectedShelf, setSelectedShelf] = useState<BotanicalCategory | null>(
    null
  );
  const [activePrepTab, setActivePrepTab] = useState(PREPARATION_TABS[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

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
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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

  const openModalWithCategory = (
    category: InquiryCategory = "Bulk Dried Herbs"
  ) => {
    setModalInitialCategory(category);
    setSelectedShelf(null);
    setInquiryModalOpen(true);
  };

  const currentPrep =
    PREPARATION_TABS.find((t) => t.id === activePrepTab) || PREPARATION_TABS[0];

  return (
    <div id="top" className="min-h-screen bg-[#FAF7F2] pb-20 md:pb-0">
      <Navbar
        onOpenInquiryModal={() => openModalWithCategory("Bulk Dried Herbs")}
      />

      <main>
        {/* HERO SECTION — Spacious, Editorial, Real Photography */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-7">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B86B35]">
                  <Star className="w-3.5 h-3.5 fill-[#B86B35] text-[#B86B35]" />
                  <span>5.0★ Local Apothecary in Mt Pleasant, UT</span>
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-tight text-[#1E3A2F] leading-[1.06]">
                  Time-Tested Herbs,{" "}
                  <span className="italic font-medium text-[#5C7466]">
                    Locally Sourced Botanicals
                  </span>{" "}
                  &amp; Friendly Guidance.
                </h1>

                <p className="text-lg sm:text-xl text-[#1E3A2F]/80 leading-relaxed max-w-xl">
                  From everyday culinary and medicinal staples to hard-to-find
                  bulk herbs sourced locally, Kathy&apos;s Herb Shop stocks
                  quality natural remedies right on State Street.
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
                  <a
                    href={SHOP_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B86B35] px-7 py-4 text-base font-semibold text-[#FAF7F2] hover:bg-[#9D5828] transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Get Directions to 438 State St</span>
                  </a>
                  <a
                    href={SHOP_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#1E3A2F]/25 px-7 py-4 text-base font-semibold text-[#1E3A2F] hover:bg-[#F1ECE1] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#B86B35]" />
                    <span>Call {SHOP_INFO.phoneDisplay}</span>
                  </a>
                </div>

                {/* Clean, Uncluttered 4-Pillar Trust Line */}
                <p className="pt-2 text-sm font-medium text-[#5C7466] leading-relaxed">
                  5.0★ Google Rating (24 Reviews) &nbsp;•&nbsp; Rare &amp; Bulk
                  Herbs in Stock &nbsp;•&nbsp; Locally Sourced Botanicals
                  &nbsp;•&nbsp; Warm, Knowledgeable Service
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_-20px_rgba(30,58,47,0.22)]">
                  <img
                    src="/images/hero-apothecary.jpg"
                    alt="Bulk dried herbs, rosebuds, dried citrus, and botanicals in clear apothecary bins at Kathy's Herb Shop"
                    className="w-full h-[380px] sm:h-[460px] lg:h-[520px] object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E3A2F]/85 via-[#1E3A2F]/35 to-transparent p-6 sm:p-8 text-[#FAF7F2]">
                    <p className="font-display text-xl sm:text-2xl italic">
                      &ldquo;Very well stocked and even a few not so common
                      herbs in bulk sourced locally.&rdquo;
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#F1ECE1]/85">
                      438 State St • Mt Pleasant, Utah
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STOCK INQUIRY SECTION — Calm Linen Surface */}
        <section id="check-stock" className="py-12 sm:py-16 bg-[#F1ECE1]/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <StockInquiryCard />
          </div>
        </section>

        {/* WHAT'S ON THE SHELVES — Spacious Editorial Grid */}
        <section id="shop-categories" className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl reveal">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B86B35]">
                Explore the Apothecary
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#1E3A2F]">
                What&apos;s on the Shelves
              </h2>
              <p className="mt-3 text-lg text-[#1E3A2F]/75">
                Select any category to see example herbs stocked in our State
                Street shop.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {BOTANICAL_CATEGORIES.map((cat, index) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedShelf(cat)}
                  className="reveal group text-left rounded-2xl bg-[#F1ECE1]/55 hover:bg-[#F1ECE1] p-8 transition-all flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <span className="font-display text-sm italic text-[#B86B35]">
                      0{index + 1} — {cat.badge}
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-[1.7rem] font-semibold text-[#1E3A2F] group-hover:text-[#B86B35] transition-colors leading-snug">
                      {cat.title}
                    </h3>
                    <p className="mt-3 text-base text-[#1E3A2F]/80 leading-relaxed">
                      {cat.shortDescription}
                    </p>
                  </div>

                  <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1E3A2F] group-hover:text-[#B86B35] transition-colors">
                    <span>Peek inside the jars</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* WHY SANPETE COUNTY LOVES KATHY'S + REAL PHOTO COLLAGE */}
        <section
          id="why-visit"
          className="py-20 sm:py-28 bg-[#F1ECE1]/60 border-y border-[#5C7466]/15"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-10 reveal">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B86B35]">
                    Small-Town Utah Hospitality
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#1E3A2F] leading-[1.1]">
                    Why Sanpete County{" "}
                    <span className="italic font-normal text-[#5C7466]">
                      Loves Kathy&apos;s
                    </span>
                  </h2>
                </div>

                <div className="space-y-8">
                  {WHY_LOVE_ITEMS.map((item, idx) => (
                    <div
                      key={item.title}
                      className="border-l-2 border-[#B86B35]/50 pl-6"
                    >
                      <span className="font-display text-sm italic text-[#B86B35]">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#1E3A2F]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-base text-[#1E3A2F]/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <a
                    href={SHOP_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E3A2F] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#2A4D3F] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#EBB84D]" />
                    <span>Call {SHOP_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openModalWithCategory("General Guidance")}
                    className="rounded-full border border-[#1E3A2F]/25 px-6 py-3.5 text-sm font-semibold text-[#1E3A2F] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    Ask Kathy a Question
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-5 items-center reveal">
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <img
                    src="/images/apothecary-jars.jpg"
                    alt="Vintage glass apothecary bottle with gold-trimmed label"
                    className="w-full h-72 sm:h-96 object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-md mt-10">
                  <img
                    src="/images/dried-lavender.jpg"
                    alt="Close-up of aromatic dried lavender botanicals"
                    className="w-full h-72 sm:h-96 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VERIFIED 5.0★ CUSTOMER REVIEWS */}
        <section
          id="reviews"
          className="py-20 sm:py-28 bg-[#1E3A2F] text-[#FAF7F2]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl reveal">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EBB84D]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#EBB84D] text-[#EBB84D]"
                  />
                ))}
                <span className="ml-2 text-[#F1ECE1]">
                  5.0★ Google Rating (24 Reviews)
                </span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#FAF7F2]">
                Trusted Across Sanpete Valley
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.quote}
                  className="reveal flex flex-col justify-between border-t border-[#5C7466]/40 pt-7"
                >
                  <blockquote className="font-display text-2xl sm:text-[1.65rem] italic leading-snug text-[#FAF7F2]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-[#EBB84D]">
                      {review.highlight}
                    </p>
                    <p className="text-xs text-[#F1ECE1]/70 mt-0.5">
                      {review.author}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* COMMON HERBAL PREPARATIONS — Clean Underline Tabs + Photo */}
        <section id="preparations" className="py-20 sm:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B86B35]">
                At-Home Apothecary Guide
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#1E3A2F]">
                Common Herbal Preparations
              </h2>
            </div>

            {/* Clean Underline Tab Bar */}
            <div
              role="tablist"
              aria-label="Herbal preparation methods"
              className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-[#5C7466]/20"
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
                    className={`pb-3.5 text-base font-medium border-b-2 transition-colors cursor-pointer ${
                      isActive
                        ? "border-[#B86B35] text-[#1E3A2F] font-semibold"
                        : "border-transparent text-[#5C7466] hover:text-[#1E3A2F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B86B35]">
                  {currentPrep.subtitle}
                </p>
                <h3 className="font-display text-3xl font-semibold text-[#1E3A2F]">
                  {currentPrep.label}
                </h3>
                <p className="text-base sm:text-lg text-[#1E3A2F]/80 leading-relaxed">
                  {currentPrep.description}
                </p>

                <ul className="pt-2 space-y-3">
                  {currentPrep.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3.5">
                      <span className="font-display text-lg italic font-semibold text-[#B86B35]">
                        0{i + 1}.
                      </span>
                      <span className="text-base text-[#1E3A2F]/85 leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="pt-2 text-sm text-[#5C7466]">
                  <span className="font-semibold text-[#1E3A2F]">
                    Popular herbs:
                  </span>{" "}
                  {currentPrep.popularHerbs.join(" • ")}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <img
                    src="/images/herbal-tea.jpg"
                    alt="Fresh chamomile blossoms used in traditional herbal teas and infusions"
                    className="w-full h-72 sm:h-88 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOURS, DIRECTIONS & FAQ */}
        <section
          id="hours-map"
          className="py-20 sm:py-28 bg-[#F1ECE1]/70 border-t border-[#5C7466]/15"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
              {/* Location & Hours */}
              <div className="lg:col-span-5 reveal space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B86B35]">
                    Visit the Shop
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F]">
                    Hours &amp; Directions
                  </h2>
                </div>

                <div className="space-y-2 text-base text-[#1E3A2F]">
                  <p className="font-semibold text-lg">{SHOP_INFO.address}</p>
                  <p>
                    <a
                      href={SHOP_INFO.phoneHref}
                      className="font-semibold text-[#B86B35] underline underline-offset-4 hover:text-[#9D5828]"
                    >
                      {SHOP_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>

                <dl className="divide-y divide-[#5C7466]/20 border-y border-[#5C7466]/20 text-base">
                  {SHOP_INFO.hours.map((row) => (
                    <div
                      key={row.day}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <dt className="font-medium text-[#1E3A2F]">{row.day}</dt>
                      <dd
                        className={`font-semibold ${
                          row.isClosed ? "text-[#B86B35]" : "text-[#1E3A2F]"
                        }`}
                      >
                        {row.time}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={SHOP_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B86B35] px-6 py-3.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#9D5828] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Practical FAQs */}
              <div id="faq" className="lg:col-span-7 reveal">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B86B35]">
                  Good to Know
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E3A2F]">
                  Frequently Asked Questions
                </h2>

                <div className="mt-6 divide-y divide-[#5C7466]/20 border-t border-[#5C7466]/20">
                  {FAQ_ITEMS.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.question} className="py-1">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 py-4 text-left font-medium text-lg text-[#1E3A2F] hover:text-[#B86B35] transition-colors cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-[#B86B35] shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="pb-4 text-base text-[#1E3A2F]/80 leading-relaxed">
                            {faq.answer}{" "}
                            {idx === 2 && (
                              <a
                                href={SHOP_INFO.phoneHref}
                                className="font-semibold text-[#B86B35] underline underline-offset-4"
                              >
                                Call {SHOP_INFO.phoneDisplay}
                              </a>
                            )}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1E3A2F] text-[#FAF7F2] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-semibold">
              {SHOP_INFO.name}
            </p>
            <p className="mt-1 text-sm text-[#F1ECE1]/80">
              {SHOP_INFO.address} •{" "}
              <a
                href={SHOP_INFO.phoneHref}
                className="underline decoration-[#EBB84D]/50 underline-offset-4 hover:text-[#EBB84D]"
              >
                {SHOP_INFO.phoneDisplay}
              </a>
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#F1ECE1]/70 max-w-xl leading-relaxed">
            Traditional herbal information on this site is for educational
            purposes only and is not intended to diagnose, treat, cure, or
            prevent any disease.
          </p>
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#5C7466]/25 px-3 py-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={SHOP_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E3A2F] px-3 py-3 text-sm font-semibold text-[#FAF7F2]"
          >
            <Phone className="w-4 h-4 text-[#EBB84D]" />
            <span>Call {SHOP_INFO.phoneDisplay}</span>
          </a>
          <a
            href={SHOP_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B86B35] px-3 py-3 text-sm font-semibold text-[#FAF7F2]"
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
            className="w-full max-w-md bg-[#FAF7F2] h-full overflow-y-auto p-7 sm:p-9 shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#5C7466]/15 pb-4">
                <span className="font-display italic text-sm text-[#B86B35]">
                  {selectedShelf.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedShelf(null)}
                  className="rounded-full p-2 text-[#1E3A2F] hover:bg-[#F1ECE1] cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3
                id="shelf-drawer-title"
                className="mt-6 font-display text-3xl font-semibold text-[#1E3A2F]"
              >
                {selectedShelf.title}
              </h3>
              <p className="mt-3 text-base text-[#1E3A2F]/80 leading-relaxed">
                {selectedShelf.drawerNote}
              </p>

              <div className="mt-7">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5C7466]">
                  On Our Shelves
                </h4>
                <ul className="mt-3 divide-y divide-[#5C7466]/15">
                  {selectedShelf.examples.map((ex) => (
                    <li
                      key={ex}
                      className="flex items-center gap-3 py-2.5 text-base font-medium text-[#1E3A2F]"
                    >
                      <Check className="w-4 h-4 text-[#B86B35] shrink-0" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#5C7466]/15 space-y-3">
              <button
                type="button"
                onClick={() =>
                  openModalWithCategory(selectedShelf.inquiryCategory)
                }
                className="w-full rounded-full bg-[#B86B35] px-5 py-3.5 text-base font-semibold text-[#FAF7F2] hover:bg-[#9D5828] transition-colors cursor-pointer"
              >
                Check Stock in This Category
              </button>
              <a
                href={SHOP_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#1E3A2F]/25 px-5 py-3 text-sm font-semibold text-[#1E3A2F]"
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
              className="absolute right-4 top-4 z-10 rounded-full bg-[#F1ECE1] p-2 text-[#1E3A2F] hover:bg-[#E6DEC9] transition-colors cursor-pointer"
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
