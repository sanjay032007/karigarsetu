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
  reverse?: boolean;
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
    reverse: false,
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
    reverse: true,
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
    reverse: false,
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
    reverse: true,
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
    reverse: false,
  },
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
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      // Subtle hero image parallax
      gsap.to("[data-hero-parallax]", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero-section]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Top hairline reading progress bar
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

      // Chapter image parallax + clip-path curtain reveal + text fade-up
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((section) => {
        const imgWrap = section.querySelector("[data-chapter-img-wrap]");
        const img = section.querySelector("[data-chapter-img]");
        const copy = section.querySelector("[data-chapter-copy]");

        if (imgWrap) {
          gsap.fromTo(
            imgWrap,
            { clipPath: "inset(8% 0% 8% 0%)", opacity: 0.6 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                end: "top 35%",
                scrub: 0.6,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -5 },
            {
              scale: 1.0,
              yPercent: 5,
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
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 75%",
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
      {/* Thin Ochre->Terracotta scroll progress hairline right beneath Navbar */}
      <div className="fixed top-[64px] sm:top-[72px] left-0 right-0 h-[2.5px] z-40 pointer-events-none bg-transparent">
        <div
          data-progress-bar
          className="h-full origin-left bg-gradient-to-r from-[#C9973E] via-[#B85C38] to-[#7A8450]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* HERO — Full Editorial Split Showcase with Real Master Weaver Photography */}
      <section
        data-hero-section
        className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-8 sm:pt-11 md:pt-14 pb-12 sm:pb-16 md:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 text-center lg:text-left">
            <p className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] text-[#B85C38] font-bold inline-flex items-center justify-center lg:justify-start gap-2">
              <span className="w-5 sm:w-6 h-px bg-[#C9973E]" />
              {lang === "en" ? "Uttar Pradesh · Heritage Craft" : "उत्तर प्रदेश · विरासत शिल्प"}
              <span className="w-5 h-px bg-[#C9973E] lg:hidden" />
            </p>

            <h1 className="font-serif text-[34px] sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-tight text-[#231E18]">
              {lang === "en" ? (
                <>
                  Crafted by hand.{" "}
                  <em className="italic text-[#B85C38] font-semibold">
                    Traced to its maker.
                  </em>
                </>
              ) : (
                <>
                  हाथों से निर्मित।{" "}
                  <em className="italic text-[#B85C38] font-semibold">
                    सीधे कारीगर की पहचान।
                  </em>
                </>
              )}
            </h1>

            <p className="font-serif text-[15px] sm:text-base md:text-[17px] text-[#5B4E3F] leading-relaxed max-w-md mx-auto lg:mx-0">
              {lang === "en"
                ? "Discover authentic ODOP crafts directly from workshops across Lucknow, Varanasi, Moradabad, Firozabad, and Khurja — every published piece sealed with a QR Product Passport."
                : "लखनऊ, वाराणसी, मुरादाबाद, फ़िरोज़ाबाद और खुर्जा की कार्यशालाओं से सीधे प्रमाणिक ओडीओपी शिल्प खोजें — हर उत्पाद अपने क्यूआर पासपोर्ट के साथ।"}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <a href="#chapter-01" className="btn-letterpress w-full sm:w-auto py-3">
                {lang === "en" ? "Read the Story" : "कथा पढ़ें"}
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <Link href="/products" className="btn-archive w-full sm:w-auto py-3">
                {lang === "en" ? "Browse Marketplace" : "बाज़ार देखें"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-[1.5px] border-[#C9973E] bg-[#FAF3E4] p-2 sm:p-2.5 md:p-3.5 shadow-[4px_4px_0_rgba(122,132,80,0.28)] sm:shadow-[8px_8px_0_rgba(122,132,80,0.28)] overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden relative bg-[#E2D5BC]">
                <img
                  data-hero-parallax
                  src={assetPath("/images/hero-loom.jpg")}
                  alt="Master weaver hands guiding antique gold zari thread on a Varanasi wooden handloom"
                  className="w-full h-full object-cover scale-110 -mt-3"
                />
              </div>
              <div className="pt-2.5 sm:pt-3 px-1 flex items-center justify-between gap-2 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5B4E3F]">
                <span className="truncate">{lang === "en" ? "Varanasi · Pit-Loom Heritage" : "वाराणसी · करघा विरासत"}</span>
                <span className="text-[#7A8450] font-bold shrink-0">
                  {lang === "en" ? "Zero Middlemen" : "शून्य बिचौलिया"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Uttar Pradesh Kashi Ghat & Awadh Arch Skyline Watermark */}
      <KashiSkylineWatermark />

      {/* Mobile-friendly Quick Craft Chapter Index Strip */}
      <div className="sticky top-[64px] sm:top-[72px] z-30 bg-[#F5EBD7]/95 backdrop-blur-md border-y border-[#C9973E]/45">
        <div className="max-w-7xl mx-auto px-4 md:px-10 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {CHAPTERS.map((ch) => (
            <a
              key={ch.num}
              href={`#chapter-${ch.num}`}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF3E4] border border-[#C9973E]/55 text-[10.5px] font-mono uppercase tracking-[0.12em] text-[#231E18] hover:border-[#B85C38] hover:text-[#B85C38] transition-colors"
            >
              <span className="text-[#7A8450] font-bold">{ch.num}</span>
              <span>{lang === "en" ? ch.cityEn : ch.cityHi}</span>
            </a>
          ))}
        </div>
      </div>

      {/* FIVE PHOTOREALISTIC EDITORIAL STORY CHAPTERS */}
      <div>
        {CHAPTERS.map((ch) => (
          <section
            key={ch.num}
            id={`chapter-${ch.num}`}
            data-chapter
            className="border-b border-[#C9973E]/35 scroll-mt-[120px]"
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-center">
              {/* Photograph Plate */}
              <div
                className={`lg:col-span-7 ${
                  ch.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div
                  data-chapter-img-wrap
                  className="border-[1.5px] border-[#C9973E] bg-[#FAF3E4] p-2 sm:p-2.5 md:p-3 shadow-[4px_4px_0_rgba(122,132,80,0.22)] sm:shadow-[7px_7px_0_rgba(122,132,80,0.22)]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#E2D5BC]">
                    <img
                      data-chapter-img
                      src={assetPath(ch.image)}
                      alt={ch.alt}
                      className="w-full h-full object-cover will-change-transform"
                    />
                  </div>
                  <div className="pt-2.5 px-1 flex items-center justify-between gap-2 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#5B4E3F]">
                    <span className="truncate">Plate {ch.num} · {lang === "en" ? ch.cityEn : ch.cityHi}</span>
                    <span className="text-[#B85C38] font-bold shrink-0">GI-Tagged ODOP</span>
                  </div>
                </div>
              </div>

              {/* Editorial Story Copy */}
              <div
                data-chapter-copy
                className={`lg:col-span-5 space-y-4 sm:space-y-5 ${
                  ch.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#7A8450] text-[#F5EBD7] tracking-[0.14em]">
                    {ch.num}
                  </span>
                  <span className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#B85C38] font-bold">
                    {lang === "en" ? ch.cityEn : ch.cityHi} · {ch.region}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.08] text-[#231E18]">
                  {lang === "en" ? ch.titleEn : ch.titleHi}
                </h2>

                <p className="font-serif italic text-base sm:text-lg text-[#7A8450]">
                  {lang === "en" ? ch.subtitleEn : ch.subtitleHi}
                </p>

                <p className="font-serif text-[15px] sm:text-[15.5px] text-[#5B4E3F] leading-relaxed">
                  {lang === "en" ? ch.storyEn : ch.storyHi}
                </p>

                <blockquote className="border-l-2 border-[#C9973E] pl-4 py-0.5 font-serif italic text-sm text-[#231E18]">
                  “{lang === "en" ? ch.quoteEn : ch.quoteHi}”
                </blockquote>

                <div className="pt-2">
                  <Link
                    href={`/products?category=${ch.slug}`}
                    className="btn-letterpress w-full sm:w-auto py-3"
                  >
                    {lang === "en" ? `Explore ${ch.titleEn}` : `${ch.titleHi} देखें`}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* CLEAN FOUR-PILLAR HOW KARIGARSETU WORKS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-14 sm:py-20">
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-14">
          <p className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] text-[#B85C38] font-bold">
            {lang === "en" ? "Direct Infrastructure" : "प्रत्यक्ष माध्यम"}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#231E18] mt-2">
            {lang === "en"
              ? "From the maker’s hands to yours"
              : "कारीगर के हाथों से सीधे आपके पास"}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              icon: <Feather className="w-5 h-5 text-[#B85C38]" />,
              num: "01",
              title: lang === "en" ? "Artisan Lists Directly" : "सीधा पंजीकरण",
              desc: lang === "en"
                ? "Workshops publish craft details, materials, and origin in 5 guided steps."
                : "कारीगर 5 आसान चरणों में सामग्री व उत्पत्ति दर्ज करते हैं।",
            },
            {
              icon: <QrCode className="w-5 h-5 text-[#7A8450]" />,
              num: "02",
              title: lang === "en" ? "QR Product Passport" : "क्यूआर पासपोर्ट",
              desc: lang === "en"
                ? "Every approved listing receives a printable vintage QR hang-tag."
                : "प्रत्येक प्रकाशित उत्पाद को प्रिंट करने योग्य क्यूआर टैग मिलता है।",
            },
            {
              icon: <MapPin className="w-5 h-5 text-[#C9973E]" />,
              num: "03",
              title: lang === "en" ? "Discover Nearby" : "आस-पास खोज",
              desc: lang === "en"
                ? "Search by UP district, PIN code, or optional location without forced tracking."
                : "पिन कोड, ज़िले या वैकल्पिक लोकेशन से स्थानीय शिल्प खोजें।",
            },
            {
              icon: <MessageSquare className="w-5 h-5 text-[#B85C38]" />,
              num: "04",
              title: lang === "en" ? "Direct Conversation" : "सीधा संवाद",
              desc: lang === "en"
                ? "Message artisans directly — agree on price, custom work, and delivery."
                : "कीमत, बदलाव और डिलीवरी सीधे कारीगर से तय करें।",
            },
          ].map((item) => (
            <div
              key={item.num}
              className="bg-[#FAF3E4] border border-[#C9973E]/65 p-5 sm:p-6 shadow-[3px_3px_0_rgba(122,132,80,0.18)] hover:border-[#B85C38] hover:-translate-y-0.5 transition-all flex flex-col"
            >
              <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-dashed border-[#C9973E]/45">
                {item.icon}
                <span className="font-mono text-xs font-bold text-[#7A8450]">{item.num}</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#231E18]">{item.title}</h3>
              <p className="text-sm text-[#5B4E3F] leading-relaxed mt-2">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Closing Invitation */}
        <div className="mt-14 sm:mt-16 border-t border-dashed border-[#C9973E]/60 pt-12 sm:pt-14 text-center">
          <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#231E18]">
            {lang === "en"
              ? "Ready to explore or register your workshop?"
              : "क्या आप बाज़ार देखने या कार्यशाला जोड़ने के लिए तैयार हैं?"}
          </h3>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 max-w-md sm:max-w-none mx-auto">
            <Link href="/products" className="btn-letterpress w-full sm:w-auto py-3">
              {lang === "en" ? "Browse Marketplace" : "बाज़ार देखें"}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/artisan?tab=register" className="btn-ink w-full sm:w-auto py-3">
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
