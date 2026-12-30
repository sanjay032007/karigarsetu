"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, Feather } from "lucide-react";
import { useKarigar } from "./KarigarContext";

interface StoryScene {
  id: string;
  numeral: string;
  kickerEn: string;
  kickerHi: string;
  titleEn: string;
  titleHi: string;
  storyEn: string;
  storyHi: string;
  quoteEn?: string;
  quoteHi?: string;
  image: string;
  secondaryImage?: string;
  imageClass?: string;
  href?: string;
  ctaEn?: string;
  ctaHi?: string;
  align: "right" | "left" | "center";
  accent: string;
}

const SCENES: StoryScene[] = [
  {
    id: "prologue",
    numeral: "00",
    kickerEn: "Prologue · Uttar Pradesh",
    kickerHi: "प्रस्तावना · उत्तर प्रदेश",
    titleEn: "Step Inside the Craft of Uttar Pradesh",
    titleHi: "उत्तर प्रदेश के शिल्प में प्रवेश करें",
    storyEn:
      "Scroll forward to travel through five heritage cities — each chapter emerging from depth in the voice of the makers who keep it alive.",
    storyHi:
      "आगे स्क्रॉल करें और पाँच विरासत शहरों की गहराई से गुज़रती शिल्प यात्रा का अनुभव करें।",
    image: "/images/hero-loom.jpg",
    imageClass: "object-cover",
    align: "center",
    accent: "#B85324",
  },
  {
    id: "lucknow",
    numeral: "01",
    kickerEn: "Lucknow · Awadh",
    kickerHi: "लखनऊ · अवध",
    titleEn: "Chikankari",
    titleHi: "चिकनकारी",
    storyEn:
      "In the quiet sunlit courtyards of Chowk, thirty-two delicate hand stitches turn plain cotton muslin into whispered shadow lace.",
    storyHi:
      "चौक की शांत आंगनों में बत्तीस बारीक हाथ के टांके सादे मलमल को कोमल छाया-कला में बदल देते हैं।",
    quoteEn: "“Every stitch waits for morning light to reveal its shadow.”",
    quoteHi: "“हर टांका सुबह की रोशनी में अपनी छाया दिखाता है।”",
    image: "/images/chikankari.jpg",
    href: "/products?category=chikankari",
    ctaEn: "Explore Chikankari",
    ctaHi: "चिकनकारी देखें",
    align: "left",
    accent: "#B85324",
  },
  {
    id: "varanasi",
    numeral: "02",
    kickerEn: "Varanasi · Kashi",
    kickerHi: "वाराणसी · काशी",
    titleEn: "Banarasi Silk",
    titleHi: "बनारसी सिल्क",
    storyEn:
      "Wooden pit looms in Madanpura weave pure mulberry silk with antique gold zari kalga and bel borders — forty days of quiet patience per drape.",
    storyHi:
      "मदनपुरा के लकड़ी के करघों पर शुद्ध रेशम और प्राचीन सोने की ज़री की चालीस दिनों की बुनाई।",
    quoteEn: "“Gold woven on sacred timber.”",
    quoteHi: "“काशी के करघों पर बुना सोना।”",
    image: "/images/banarasi.jpg",
    secondaryImage: "/images/hero-loom.jpg",
    href: "/products?category=banarasi-silk",
    ctaEn: "Explore Banarasi Silk",
    ctaHi: "बनारसी सिल्क देखें",
    align: "right",
    accent: "#943E16",
  },
  {
    id: "moradabad",
    numeral: "03",
    kickerEn: "Moradabad · Rohilkhand",
    kickerHi: "मुरादाबाद · रोहिलखंड",
    titleEn: "Peetal Nagri Brassware",
    titleHi: "पीतल नगरी शिल्प",
    storyEn:
      "Fire, anvil, and hand chisel transform solid brass into heirloom thalis and temple diyas etched with floral geometry.",
    storyHi:
      "आग, निहाई और छेनी से ठोस पीतल को फूलों की नक्काशीदार थालियों और दीयों में ढाला जाता है।",
    quoteEn: "“Good brass warms with every year it spends in a home.”",
    quoteHi: "“अच्छा पीतल घर में बिताए हर वर्ष के साथ और निखरता है।”",
    image: "/images/brassware.jpg",
    href: "/products?category=brassware",
    ctaEn: "Explore Brassware",
    ctaHi: "पीतल शिल्प देखें",
    align: "left",
    accent: "#A66E1E",
  },
  {
    id: "firozabad",
    numeral: "04",
    kickerEn: "Firozabad · Braj",
    kickerHi: "फ़िरोज़ाबाद · ब्रज",
    titleEn: "Hand-Blown Glassware",
    titleHi: "हस्तनिर्मित कांच कला",
    storyEn:
      "Beside glowing clay furnaces, a single steady breath shapes amber, marigold, and Ganga teal vessels — each holding tiny human air bubbles.",
    storyHi:
      "दहकती भट्टियों के पास एक स्थिर सांस एम्बर, गेंदा और गंगा नीले रंग के अनूठे फूलदान गढ़ती है।",
    quoteEn: "“No two vessels hold the exact same fraction of sunlight.”",
    quoteHi: "“कोई भी दो फूलदान रोशनी को एक जैसा नहीं सहेजते।”",
    image: "/images/glassware.jpg",
    href: "/products?category=glassware",
    ctaEn: "Explore Glassware",
    ctaHi: "कांच शिल्प देखें",
    align: "right",
    accent: "#283F54",
  },
  {
    id: "khurja",
    numeral: "05",
    kickerEn: "Khurja · Bulandshahr",
    kickerHi: "खुर्जा · बुलंदशहर",
    titleEn: "Glazed Ceramic Pottery",
    titleHi: "खुर्जा सिरेमिक पॉटरी",
    storyEn:
      "Wheel-thrown stoneware clay hand-painted with indigo, terracotta, and ochre floral vines, sealed by the warmth of heritage kilns.",
    storyHi:
      "चाक पर गढ़े गए सिरेमिक बर्तन जिन पर नीले और टेराकोटा फूलों की चित्रकारी की जाती है।",
    quoteEn: "“Clay remembers the curve of the palm that lifted it.”",
    quoteHi: "“मिट्टी उस हथेली की गोलाई हमेशा याद रखती है।”",
    image: "/images/pottery.jpg",
    href: "/products?category=khurja-pottery",
    ctaEn: "Explore Pottery",
    ctaHi: "खुर्जा पॉटरी देखें",
    align: "left",
    accent: "#283F54",
  },
];

export function Story3DCorridor() {
  const { lang } = useKarigar();
  const runwayRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0); // 0 to 1
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const targetRef = useRef(0);
  const currentRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const stickyHeight = Math.max(540, window.innerHeight - 104);
      const total = Math.max(1, el.offsetHeight - stickyHeight);
      const raw = Math.min(total, Math.max(0, 104 - rect.top));
      targetRef.current = raw / total;
    };

    const onPointerMove = (e: PointerEvent) => {
      setPointer({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };

    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      currentRef.current += (targetRef.current - currentRef.current) * 0.085;
      setProgress(currentRef.current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    onScroll();
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const totalScenes = SCENES.length;
  const activeFloat = progress * (totalScenes - 1);
  const activeIdx = Math.round(activeFloat);

  const jumpToScene = (idx: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(totalScenes - 1, idx));
    const stickyHeight = Math.max(540, window.innerHeight - 104);
    const maxScroll = el.offsetHeight - stickyHeight;
    window.scrollTo({
      top: el.offsetTop - 104 + (clamped / (totalScenes - 1)) * maxScroll,
      behavior: "smooth",
    });
  };

  return (
    <div ref={runwayRef} className="relative h-[380vh] w-full">
      {/* Pinned Full-Viewport 3D Perspective Stage */}
      <div
        className="sticky top-[104px] h-[calc(100vh-104px)] min-h-[540px] w-full overflow-hidden paper-texture"
        style={{
          perspective: "1300px",
          perspectiveOrigin: `${50 + pointer.x * 4}% ${48 + pointer.y * 3}%`,
        }}
      >
        {/* Warm radial sunlit gallery atmosphere */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(252,249,242,0.85) 0%, rgba(235,224,204,0.45) 52%, rgba(214,196,170,0.68) 100%)",
          }}
        />

        {/* Subtle 3D Architectural Perspective Floor Lines */}
        <div
          className="absolute inset-x-0 bottom-0 h-[44vh] pointer-events-none opacity-30"
          style={{
            transformOrigin: "bottom center",
            transform: "perspective(900px) rotateX(68deg)",
            backgroundImage:
              "linear-gradient(to right, rgba(36,29,23,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(36,29,23,0.22) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            backgroundPosition: `center ${(progress * 360).toFixed(1)}px`,
          }}
        />

        {/* 3D Z-Axis Scene Stack */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {SCENES.map((scene, idx) => {
            const delta = idx - activeFloat; // 0 = active focus, >0 = deeper ahead, <0 = passed camera
            const absDelta = Math.abs(delta);
            if (absDelta > 0.72) return null;

            const translateZ = -delta * 640;
            const translateY = delta * -20;
            const rotateY =
              scene.align === "center"
                ? pointer.x * -4
                : scene.align === "left"
                ? delta * 10 + pointer.x * -3
                : -delta * 10 + pointer.x * -3;
            const rotateX = pointer.y * 2.5;
            // Clean sharp crossfade — prevents previous chapter ghosting over active scene
            const opacity = Math.max(0, 1 - Math.pow(absDelta / 0.62, 1.8));
            const blurPx = absDelta > 0.25 ? Math.min(5, (absDelta - 0.25) * 9) : 0;
            const isInteractive = absDelta < 0.35;

            return (
              <div
                key={scene.id}
                className="absolute inset-0 flex items-center justify-center px-5 md:px-14 pt-16 pb-20"
                style={{
                  transform: `translate3d(0, ${translateY.toFixed(1)}px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg)`,
                  opacity,
                  filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(1)}px)` : "none",
                  pointerEvents: isInteractive ? "auto" : "none",
                  willChange: "transform, opacity",
                }}
              >
                {scene.align === "center" ? (
                  /* PROLOGUE CENTERED 3D FRONTISPIECE */
                  <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                      <span className="editorial-kicker">
                        {lang === "en" ? scene.kickerEn : scene.kickerHi}
                      </span>
                      <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] text-ink">
                        {lang === "en" ? scene.titleEn : scene.titleHi}
                      </h1>
                      <p className="font-serif text-base md:text-lg text-sepia leading-relaxed max-w-lg mx-auto lg:mx-0">
                        {lang === "en" ? scene.storyEn : scene.storyHi}
                      </p>
                      <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => jumpToScene(1)}
                          className="btn-letterpress"
                        >
                          {lang === "en" ? "Enter Chapter I" : "अध्याय I में प्रवेश"}
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <Link href="/artisan?tab=register" className="btn-archive">
                          <Feather className="w-3.5 h-3.5 text-terracotta" />
                          {lang === "en" ? "Join as Artisan" : "कारीगर जुड़ें"}
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-6 flex justify-center">
                      <div className="vintage-frame plate-corners p-3 md:p-4 max-w-md md:max-w-lg w-full shadow-[14px_22px_42px_-14px_rgba(36,29,23,0.4)]">
                        <div className="aspect-[16/10] overflow-hidden border border-ink/25 bg-sand">
                          <img
                            src={scene.image}
                            alt="Master weaver working at a traditional Varanasi handloom"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="pt-2.5 px-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-sepia">
                          <span>Prologue · Kashi Pit-Loom</span>
                          <span>Uttar Pradesh</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* CHAPTERS I–V: LAYERED 3D PHOTOGRAPHIC SPREAD */
                  <div
                    className={`max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                      scene.align === "right" ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    {/* Story Column */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="font-mono text-xs font-bold px-2 py-0.5 border border-ink bg-cream text-ink"
                          style={{ boxShadow: `2px 2px 0 ${scene.accent}` }}
                        >
                          CH. {scene.numeral}
                        </span>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-terracotta font-bold">
                          {lang === "en" ? scene.kickerEn : scene.kickerHi}
                        </span>
                      </div>

                      <h2 className="font-serif text-4xl sm:text-5xl font-bold text-ink leading-[1.06]">
                        {lang === "en" ? scene.titleEn : scene.titleHi}
                      </h2>

                      <p className="font-serif text-base md:text-lg text-sepia leading-relaxed">
                        {lang === "en" ? scene.storyEn : scene.storyHi}
                      </p>

                      {scene.quoteEn && (
                        <blockquote
                          className="font-serif italic text-sm md:text-base text-ink border-l-2 pl-4 py-1"
                          style={{ borderColor: scene.accent }}
                        >
                          {lang === "en" ? scene.quoteEn : scene.quoteHi}
                        </blockquote>
                      )}

                      {scene.href && (
                        <div className="pt-2">
                          <Link href={scene.href} className="btn-letterpress">
                            {lang === "en" ? scene.ctaEn : scene.ctaHi}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>

                    {/* Multi-Layer 3D Depth Photography Stack */}
                    <div className="lg:col-span-7 relative flex justify-center items-center">
                      {scene.secondaryImage && (
                        <div
                          className="hidden md:block absolute -top-8 -left-8 w-56 opacity-90 pointer-events-none"
                          style={{
                            transform: `translate3d(${pointer.x * -16}px, ${pointer.y * -12}px, -110px) rotate(-3deg)`,
                          }}
                        >
                          <div className="bg-cream border border-ink/50 p-2 shadow-[6px_12px_24px_-8px_rgba(36,29,23,0.3)]">
                            <img
                              src={scene.secondaryImage}
                              alt="Handloom detail"
                              className="w-full aspect-[4/3] object-cover"
                            />
                          </div>
                        </div>
                      )}

                      <div
                        className="vintage-frame plate-corners p-3 md:p-4 w-full max-w-xl shadow-[16px_26px_48px_-16px_rgba(36,29,23,0.42)] relative z-10"
                        style={{
                          transform: `translate3d(${pointer.x * 10}px, ${pointer.y * 8}px, 30px)`,
                        }}
                      >
                        <div className="aspect-[4/3] overflow-hidden border border-ink/25 bg-sand">
                          <img
                            src={scene.image}
                            alt={lang === "en" ? scene.titleEn : scene.titleHi}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="pt-2.5 px-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-sepia">
                          <span>Plate {scene.numeral} · KarigarSetu Archive</span>
                          <span>{lang === "en" ? scene.kickerEn : scene.kickerHi}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Minimal Depth Navigation HUD */}
        <div className="absolute bottom-6 left-5 right-5 md:left-10 md:right-10 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-cream/90 backdrop-blur-sm border border-ink/40 px-3 py-1.5 shadow-[2px_2px_0_rgba(36,29,23,0.12)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-terracotta font-bold">
              {SCENES[activeIdx]?.numeral} / 0{totalScenes - 1}
            </span>
            <span className="h-3 w-px bg-ink/25" />
            <span className="font-serif italic text-xs text-ink hidden sm:inline">
              {lang === "en" ? SCENES[activeIdx]?.titleEn : SCENES[activeIdx]?.titleHi}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {SCENES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpToScene(i)}
                className={`h-2 border border-ink transition-all ${
                  i === activeIdx
                    ? "w-7 bg-terracotta"
                    : "w-2 bg-cream hover:bg-marigold"
                }`}
                aria-label={`Jump to ${s.titleEn}`}
              />
            ))}
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              disabled={activeIdx === 0}
              onClick={() => jumpToScene(activeIdx - 1)}
              className="btn-archive py-1.5 px-2.5 disabled:opacity-35"
              aria-label="Previous scene"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              disabled={activeIdx === totalScenes - 1}
              onClick={() => jumpToScene(activeIdx + 1)}
              className="btn-archive py-1.5 px-2.5 disabled:opacity-35"
              aria-label="Next scene"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
