"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Feather, QrCode, MapPin, MessageSquare } from "lucide-react";
import { useKarigar } from "./KarigarContext";
import { t } from "@/lib/i18n";
import { assetPath } from "@/lib/asset";
import { KashiSkylineWatermark, UPHeritageFloorBand } from "./UPHeritageBands";

gsap.registerPlugin(ScrollTrigger);

interface CraftChapter {
  num: string;
  slug: string;
  cityEn: string;
  cityHi: string;
  region: string;
  titleEn: string;
  titleHi: string;
  subtitleEn: string;
  subtitleHi: string;
  storyEn: string;
  storyHi: string;
  quoteEn: string;
  quoteHi: string;
  image: string;
  alt: string;
  metaTime: string;
  metaMaterial: string;
  reverse?: boolean;
  tone: "cream" | "olive" | "sand";
}

const CHAPTERS: CraftChapter[] = [
  {
    num: "01",
    slug: "chikankari",
    cityEn: "Lucknow",
    cityHi: "लखनऊ",
    region: "Awadh",
    titleEn: "Chikankari",
    titleHi: "चिकनकारी",
    subtitleEn: "Poetry stitched in shadow on fine muslin",
    subtitleHi: "महीन मलमल पर छाया में पिरोई गई कविता",
    storyEn:
      "Inside the sunlit courtyards of Chowk, needles move with a hush passed down through generations. Thirty-two traditional stitches — Bakhiya, Phanda, and Keel Kangan — turn unbleached cotton into whispered heirloom lace.",
    storyHi:
      "चौक के शांत आंगनों में बत्तीस पारंपरिक टांके — बखिया, फंदा और कील-कंगन — सादे सूती वस्त्र को कोमल विरासत में बदल देते हैं।",
    quoteEn: "Every stitch waits for morning light to reveal its shadow.",
    quoteHi: "हर टांका सुबह की रोशनी में अपनी छाया दिखाता है।",
    image: "/images/chikankari.jpg",
    alt: "Hand-embroidered ivory Lucknow Chikankari cotton kurta",
    metaTime: "12–21 days",
    metaMaterial: "Mul Cotton & Resham",
    reverse: false,
    tone: "cream",
  },
  {
    num: "02",
    slug: "banarasi-silk",
    cityEn: "Varanasi",
    cityHi: "वाराणसी",
    region: "Kashi",
    titleEn: "Banarasi Silk",
    titleHi: "बनारसी सिल्क",
    subtitleEn: "Antique gold zari woven on sacred timber",
    subtitleHi: "काशी के लकड़ी के करघों पर बुना प्राचीन सोना",
    storyEn:
      "Along the narrow lanes of Madanpura, wooden pit looms keep a centuries-old rhythm. Pure mulberry silk meets antique gold zari in sprawling kalga and bel borders shaped from hand-punched jacquard cards.",
    storyHi:
      "मदनपुरा की संकरी गलियों में लकड़ी के करघे सदियों पुरानी लय पर चलते हैं। शुद्ध रेशम और सोने की ज़री मिलकर कलगा और बेल की विरासत गढ़ते हैं।",
    quoteEn: "A single heirloom drape holds forty days of quiet patience.",
    quoteHi: "एक विरासत साड़ी चालीस दिनों के शांत धैर्य की कहानी कहती है।",
    image: "/images/banarasi.jpg",
    alt: "Folded heirloom Varanasi Banarasi silk saree with gold zari",
    metaTime: "30–45 days",
    metaMaterial: "Katan Silk & Zari",
    reverse: true,
    tone: "olive",
  },
  {
    num: "03",
    slug: "brassware",
    cityEn: "Moradabad",
    cityHi: "मुरादाबाद",
    region: "Rohilkhand",
    titleEn: "Brassware",
    titleHi: "पीतल शिल्प",
    subtitleEn: "Hammered light and hand-chiseled floral metal",
    subtitleHi: "आग, निहाई और छेनी से गढ़ी पीतल की चमक",
    storyEn:
      "Across Peetal Nagri, fire and anvil shape molten brass into temple diyas, hammered vessels, and heirloom thalis. Master engravers trace Mughal botanical geometry stroke by stroke until metal breathes like parchment.",
    storyHi:
      "पीतल नगरी में आग और निहाई पर गढ़े गए दीये और थालियाँ आकार लेते हैं। उस्ताद कारीगर छेनी से हर फूल और बेल को सजीव करते हैं।",
    quoteEn: "Good brass warms with every year it spends in a home.",
    quoteHi: "अच्छा पीतल घर में बिताए हर वर्ष के साथ और निखरता है।",
    image: "/images/brassware.jpg",
    alt: "Hand-engraved Moradabad brassware decorative plate, vase, and diya",
    metaTime: "5–10 days",
    metaMaterial: "Solid Seasoned Brass",
    reverse: false,
    tone: "cream",
  },
  {
    num: "04",
    slug: "glassware",
    cityEn: "Firozabad",
    cityHi: "फ़िरोज़ाबाद",
    region: "Braj",
    titleEn: "Glassware",
    titleHi: "कांच शिल्प",
    subtitleEn: "A single steady breath turned into amber",
    subtitleHi: "एक स्थिर सांस से ढला एम्बर और गंगा नीला कांच",
    storyEn:
      "Beside glowing clay furnaces, artisans gather molten silica on iron blowpipes. One steady breath traps warm amber, marigold, and Ganga teal inside delicate vessels — each carrying tiny human air bubbles.",
    storyHi:
      "दहकती भट्टियों के पास कारीगर पिघले कांच को फूंककर आकार देते हैं। एम्बर, गेंदा और गंगा नीले रंग की चमक हर फूलदान को अनूठा बनाती है।",
    quoteEn: "No two vessels hold the exact same fraction of sunlight.",
    quoteHi: "कोई भी दो फूलदान रोशनी को एक जैसा नहीं सहेजते।",
    image: "/images/glassware.jpg",
    alt: "Hand-blown Firozabad amber, marigold, and teal glass vases",
    metaTime: "2–4 days",
    metaMaterial: "Silica & Mineral Dyes",
    reverse: true,
    tone: "sand",
  },
  {
    num: "05",
    slug: "khurja-pottery",
    cityEn: "Khurja",
    cityHi: "खुर्जा",
    region: "Bulandshahr",
    titleEn: "Khurja Pottery",
    titleHi: "खुर्जा पॉटरी",
    subtitleEn: "Wheel-thrown clay painted with floral blooms",
    subtitleHi: "चाक पर गढ़ी मिट्टी और हाथ से बनी फूलों की चित्रकारी",
    storyEn:
      "Born along historic caravan roads, Khurja’s potters shape stoneware clay on spinning wheels, hand-paint muted indigo, terracotta, and ochre blooms, and surrender every vessel to the alchemy of the kiln.",
    storyHi:
      "ऐतिहासिक मार्गों के किनारे खुर्जा के कुम्हार चाक पर मिट्टी गढ़ते हैं, फूल उकेरते हैं और भट्टी की आंच में उसे अमिट रूप देते हैं।",
    quoteEn: "Clay remembers the curve of the palm that lifted it.",
    quoteHi: "मिट्टी उस हथेली की गोलाई को हमेशा याद रखती है।",
    image: "/images/pottery.jpg",
    alt: "Hand-painted Khurja glazed ceramic vessels and bowls",
    metaTime: "7–12 days",
    metaMaterial: "Glazed Stoneware Clay",
    reverse: false,
    tone: "cream",
  },
];

const MARQUEE_ITEMS = [
  "Lucknow · Chikankari",
  "Varanasi · Banarasi Silk",
  "Moradabad · Brassware",
  "Firozabad · Glassware",
  "Khurja · Pottery",
  "Kannauj · Attar",
  "Saharanpur · Woodwork",
  "Bhadohi · Carpets",
];

export function EditorialShowcase() {
  const { lang } = useKarigar();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    const updateLenis = (time: number) => {
      if (lenis) lenis.raf(time * 1000);
    };

    if (!prefersReducedMotion) {
      lenis = new Lenis({ duration: 1.12, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      gsap.to("[data-hero-parallax]", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero-section]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to("[data-progress-bar]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((section) => {
        const imgWrap = section.querySelector("[data-chapter-img-wrap]");
        const img = section.querySelector("[data-chapter-img]");
        const copy = section.querySelector("[data-chapter-copy]");

        if (imgWrap) {
          gsap.fromTo(
            imgWrap,
            { clipPath: "inset(6% 0% 6% 0%)", opacity: 0.65 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 84%",
                end: "top 40%",
                scrub: 0.55,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.07, yPercent: -4 },
            {
              scale: 1.0,
              yPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });
    }, rootRef);

    return () => {
      ctx.revert();
      if (lenis) {
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
      }
    };
  }, []);

  return (
    <div ref={rootRef} className="paper-texture text-[#231E18]">
      {/* Thin Ochre->Terracotta scroll progress hairline */}
      <div className="fixed top-[64px] sm:top-[72px] left-0 right-0 h-[2.5px] z-40 pointer-events-none">
        <div
          data-progress-bar
          className="h-full origin-left bg-gradient-to-r from-[#C9973E] via-[#B85C38] to-[#7A8450]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* HERO — Magazine Cover Editorial Spread */}
      <section
        data-hero-section
        className="relative overflow-hidden max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-8 sm:pt-12 md:pt-16 pb-12 sm:pb-16 md:pb-24"
      >
        {/* Subtle giant editorial watermark behind hero */}
        <span
          className="hidden lg:block pointer-events-none select-none absolute top-4 left-6 font-serif text-[128px] font-bold tracking-tight text-[#C9973E]/[0.07] leading-none"
          aria-hidden="true"
        >
          Uttar Pradesh
        </span>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 text-center lg:text-left">
            <p className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] text-[#B85C38] font-bold inline-flex items-center justify-center lg:justify-start gap-2.5">
              <span className="w-6 h-px bg-[#C9973E]" />
              {lang === "en" ? "Issue I · Direct Craft Archive" : "अंक I · प्रत्यक्ष शिल्प संग्रह"}
              <span className="w-6 h-px bg-[#C9973E] lg:hidden" />
            </p>

            <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[58px] font-bold leading-[1.04] tracking-tight text-[#231E18]">
              {lang === "en" ? (
                <>
                  Crafted by hand.{" "}
                  <em className="italic text-[#B85C38] font-normal block sm:inline">
                    Traced to its maker.
                  </em>
                </>
              ) : (
                <>
                  हाथों से निर्मित।{" "}
                  <em className="italic text-[#B85C38] font-normal block sm:inline">
                    सीधे कारीगर की पहचान।
                  </em>
                </>
              )}
            </h1>

            <p className="font-serif text-[15px] sm:text-[17px] text-[#5B4E3F] leading-relaxed max-w-md mx-auto lg:mx-0">
              {lang === "en"
                ? "Authentic ODOP crafts directly from workshops across Lucknow, Varanasi, Moradabad, Firozabad, and Khurja — every published piece sealed with a QR Product Passport."
                : "लखनऊ, वाराणसी, मुरादाबाद, फ़िरोज़ाबाद और खुर्जा की कार्यशालाओं से सीधे प्रमाणिक ओडीओपी शिल्प — हर उत्पाद अपने क्यूआर पासपोर्ट के साथ।"}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2">
              <a
                href="#chapter-01"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#B85C38] text-[#F5EBD7] text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:bg-[#964627] transition-colors w-full sm:w-auto"
              >
                {lang === "en" ? "Read the Story" : "कथा पढ़ें"}
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#7A8450] text-[#231E18] text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:bg-[#7A8450] hover:text-[#F5EBD7] transition-colors w-full sm:w-auto"
              >
                {lang === "en" ? "Browse Catalogue" : "संग्रह देखें"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="border border-[#C9973E]/70 bg-[#FAF3E4] p-2 sm:p-3 overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden relative bg-[#E2D5BC]">
                <img
                  data-hero-parallax
                  src={assetPath("/images/hero-loom.jpg")}
                  alt="Master weaver hands guiding antique gold zari thread on a Varanasi wooden handloom"
                  className="w-full h-full object-cover scale-110 -mt-3"
                />
              </div>
            </div>
            {/* Clean overlapping editorial plate caption (desktop bottom-left) */}
            <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-[#7A8450] text-[#F5EBD7] px-4 py-2.5 flex items-center justify-between sm:justify-start gap-4 border-l-4 border-[#C9973E]">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                {lang === "en" ? "Varanasi · Pit-Loom" : "वाराणसी · करघा"}
              </span>
              <span className="h-3 w-px bg-[#F5EBD7]/35" />
              <span className="font-serif italic text-xs text-[#F5EBD7]/95">
                {lang === "en" ? "Zero Middlemen" : "शून्य बिचौलिया"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Uttar Pradesh Kashi Ghat & Awadh Arch Skyline Watermark */}
      <KashiSkylineWatermark />

      {/* Full-Width Terracotta & Ochre Heritage Ticker */}
      <div className="w-full overflow-hidden bg-[#B85C38] text-[#F5EBD7] border-y border-[#C9973E]/70 py-2.5">
        <div className="animate-marquee-slow items-center gap-8 font-mono text-[10.5px] uppercase tracking-[0.22em]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#F5EBD7]/55">❖</span>
            </span>
          ))}
        </div>
      </div>

      {/* Quick Chapter Navigation Strip */}
      <div className="bg-[#FAF3E4]/95 border-b border-[#C9973E]/45">
        <div className="max-w-7xl mx-auto px-4 md:px-10 py-3 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar">
          {CHAPTERS.map((ch) => (
            <a
              key={ch.num}
              href={`#chapter-${ch.num}`}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 border border-[#C9973E]/50 text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#231E18] hover:bg-[#7A8450] hover:text-[#F5EBD7] hover:border-[#7A8450] transition-colors"
            >
              <span className="opacity-70">{ch.num}</span>
              <span>{lang === "en" ? ch.cityEn : ch.cityHi}</span>
            </a>
          ))}
        </div>
      </div>

      {/* FIVE PHOTOREALISTIC CHAPTERS WITH DISTINCT TONAL RHYTHM */}
      <div>
        {CHAPTERS.map((ch) => {
          const isOlive = ch.tone === "olive";
          const isSand = ch.tone === "sand";

          const sectionBg = isOlive
            ? "bg-[#7A8450] text-[#F5EBD7]"
            : isSand
            ? "bg-[#EFE2C7] text-[#231E18]"
            : "bg-transparent text-[#231E18]";

          const bodyColor = isOlive ? "text-[#F5EBD7]/88" : "text-[#5B4E3F]";
          const kickerColor = isOlive ? "text-[#F5EBD7]" : "text-[#B85C38]";
          const subColor = isOlive ? "text-[#F5EBD7]/90 italic" : "text-[#7A8450] italic";
          const ghostNumColor = isOlive ? "text-[#F5EBD7]/[0.12]" : "text-[#C9973E]/[0.18]";
          const frameStyle = isOlive
            ? "border-[#C9973E] bg-[#666F41]"
            : "border-[#C9973E]/70 bg-[#FAF3E4]";
          const quoteBorder = isOlive ? "border-[#F5EBD7]/70" : "border-[#C9973E]";
          const ctaClass = isOlive
            ? "inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F5EBD7] text-[#231E18] text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:bg-[#B85C38] hover:text-[#F5EBD7] transition-colors w-full sm:w-auto"
            : "inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#B85C38] text-[#F5EBD7] text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:bg-[#964627] transition-colors w-full sm:w-auto";

          return (
            <section
              key={ch.num}
              id={`chapter-${ch.num}`}
              data-chapter
              className={`${sectionBg} border-b border-[#C9973E]/35 scroll-mt-[72px]`}
            >
              <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-14 sm:py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
                {/* Photograph Plate */}
                <div className={`lg:col-span-7 ${ch.reverse ? "lg:order-2" : "lg:order-1"}`}>
                  <div
                    data-chapter-img-wrap
                    className={`group border ${frameStyle} p-2 sm:p-3 transition-shadow duration-300`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#E2D5BC]">
                      <img
                        data-chapter-img
                        src={assetPath(ch.image)}
                        alt={ch.alt}
                        className="w-full h-full object-cover will-change-transform group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                    <div
                      className={`pt-2.5 px-1 flex items-center justify-between gap-2 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] ${
                        isOlive ? "text-[#F5EBD7]/80" : "text-[#5B4E3F]"
                      }`}
                    >
                      <span>Plate {ch.num} · {lang === "en" ? ch.cityEn : ch.cityHi}</span>
                      <span>GI-Tagged ODOP</span>
                    </div>
                  </div>
                </div>

                {/* Editorial Story Copy */}
                <div
                  data-chapter-copy
                  className={`lg:col-span-5 relative space-y-4 sm:space-y-5 ${
                    ch.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {/* Oversized editorial ghost numeral */}
                  <span
                    className={`hidden sm:block pointer-events-none select-none font-serif text-[88px] leading-none font-bold -mb-10 ${ghostNumColor}`}
                    aria-hidden="true"
                  >
                    {ch.num}
                  </span>

                  <p className={`font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] font-bold flex items-center gap-2 ${kickerColor}`}>
                    <span className="w-5 h-px bg-[#C9973E]" />
                    {lang === "en" ? ch.cityEn : ch.cityHi} · {ch.region}
                  </p>

                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06]">
                    {lang === "en" ? ch.titleEn : ch.titleHi}
                  </h2>

                  <p className={`font-serif text-base sm:text-lg ${subColor}`}>
                    {lang === "en" ? ch.subtitleEn : ch.subtitleHi}
                  </p>

                  <p className={`font-serif text-[15px] sm:text-[15.5px] leading-relaxed ${bodyColor}`}>
                    {lang === "en" ? ch.storyEn : ch.storyHi}
                  </p>

                  <blockquote className={`border-l-2 pl-4 py-0.5 font-serif italic text-sm ${quoteBorder}`}>
                    “{lang === "en" ? ch.quoteEn : ch.quoteHi}”
                  </blockquote>

                  {/* Editorial Craft Spec Hairline Row */}
                  <div
                    className={`grid grid-cols-2 gap-4 py-3.5 border-y border-dashed ${
                      isOlive ? "border-[#F5EBD7]/35" : "border-[#C9973E]/55"
                    } text-xs`}
                  >
                    <div>
                      <span className={`block font-mono text-[9.5px] uppercase tracking-[0.16em] ${isOlive ? "text-[#F5EBD7]/70" : "text-[#5B4E3F]"}`}>
                        {lang === "en" ? "Typical Craft Time" : "निर्माण अवधि"}
                      </span>
                      <span className="font-serif font-semibold mt-0.5 block">{ch.metaTime}</span>
                    </div>
                    <div>
                      <span className={`block font-mono text-[9.5px] uppercase tracking-[0.16em] ${isOlive ? "text-[#F5EBD7]/70" : "text-[#5B4E3F]"}`}>
                        {lang === "en" ? "Primary Material" : "प्रमुख सामग्री"}
                      </span>
                      <span className="font-serif font-semibold mt-0.5 block">{ch.metaMaterial}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link href={`/products?category=${ch.slug}`} className={ctaClass}>
                      {lang === "en" ? `Explore ${ch.titleEn}` : `${ch.titleHi} देखें`}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* CLEAN EDITORIAL 4-COLUMN INDEX (No boxy repetitive cards) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#C9973E]/55">
          <div>
            <p className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] text-[#B85C38] font-bold">
              {lang === "en" ? "Direct Infrastructure" : "प्रत्यक्ष माध्यम"}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#231E18] mt-1.5">
              {lang === "en" ? "How KarigarSetu connects you" : "कारीगरसेतु कैसे जोड़ता है"}
            </h2>
          </div>
          <p className="font-serif italic text-sm text-[#5B4E3F] max-w-sm">
            {lang === "en"
              ? "Zero middlemen, honest provenance, and direct conversations with every workshop."
              : "शून्य बिचौलिया, ईमानदार प्रमाण और हर कार्यशाला से सीधा संवाद।"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {[
            {
              icon: <Feather className="w-4 h-4 text-[#B85C38]" />,
              num: "01",
              title: lang === "en" ? "Artisan Lists Directly" : "सीधा पंजीकरण",
              desc: lang === "en"
                ? "Workshops publish craft details, materials, and origin in five simple steps."
                : "कारीगर पांच आसान चरणों में सामग्री व उत्पत्ति दर्ज करते हैं।",
            },
            {
              icon: <QrCode className="w-4 h-4 text-[#7A8450]" />,
              num: "02",
              title: lang === "en" ? "QR Product Passport" : "क्यूआर पासपोर्ट",
              desc: lang === "en"
                ? "Every approved listing receives a printable vintage QR hang-tag."
                : "प्रत्येक प्रकाशित उत्पाद को प्रिंट करने योग्य क्यूआर टैग मिलता है।",
            },
            {
              icon: <MapPin className="w-4 h-4 text-[#C9973E]" />,
              num: "03",
              title: lang === "en" ? "Discover Nearby" : "आस-पास खोज",
              desc: lang === "en"
                ? "Search by UP district, PIN code, or optional location without forced tracking."
                : "पिन कोड, ज़िले या वैकल्पिक लोकेशन से स्थानीय शिल्प खोजें।",
            },
            {
              icon: <MessageSquare className="w-4 h-4 text-[#B85C38]" />,
              num: "04",
              title: lang === "en" ? "Direct Conversation" : "सीधा संवाद",
              desc: lang === "en"
                ? "Message artisans directly — agree on price, custom work, and delivery."
                : "कीमत, बदलाव और डिलीवरी सीधे कारीगर से तय करें।",
            },
          ].map((item) => (
            <div key={item.num} className="space-y-3 pt-4 border-t-2 border-[#C9973E]/60">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#7A8450] tracking-[0.14em]">
                  {item.num}
                </span>
                {item.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-[#231E18]">{item.title}</h3>
              <p className="font-serif text-sm text-[#5B4E3F] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Closing Invitation */}
        <div className="mt-16 pt-12 border-t border-dashed border-[#C9973E]/60 text-center">
          <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#231E18]">
            {lang === "en"
              ? "Ready to explore or register your workshop?"
              : "क्या आप बाज़ार देखने या कार्यशाला जोड़ने के लिए तैयार हैं?"}
          </h3>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 max-w-md sm:max-w-none mx-auto">
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#B85C38] text-[#F5EBD7] text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:bg-[#964627] transition-colors w-full sm:w-auto"
            >
              {lang === "en" ? "Browse Marketplace" : "बाज़ार देखें"}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/artisan?tab=register"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#7A8450] text-[#F5EBD7] text-[11.5px] font-semibold uppercase tracking-[0.14em] hover:bg-[#5A6238] transition-colors w-full sm:w-auto"
            >
              <Feather className="w-3.5 h-3.5" />
              {t(lang, "navJoinArtisan")}
            </Link>
          </div>
        </div>
      </section>

      {/* Inlaid Agra / Awadh Pietra Dura & Jhallar Heritage Floor Band */}
      <UPHeritageFloorBand />
    </div>
  );
}
