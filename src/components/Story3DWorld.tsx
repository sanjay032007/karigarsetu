"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowDown, ArrowLeft, ArrowRight, Feather } from "lucide-react";
import { useKarigar } from "./KarigarContext";

interface ChapterBeat {
  id: string;
  numeral: string;
  kickerEn: string;
  kickerHi: string;
  titleEn: string;
  titleHi: string;
  bodyEn: string;
  bodyHi: string;
  href?: string;
  ctaEn?: string;
  ctaHi?: string;
  camPos: [number, number, number];
  lookAt: [number, number, number];
}

const CHAPTER_BEATS: ChapterBeat[] = [
  {
    id: "prologue",
    numeral: "00",
    kickerEn: "Prologue · Uttar Pradesh",
    kickerHi: "प्रस्तावना · उत्तर प्रदेश",
    titleEn: "A 3D Journey Through Living Craft",
    titleHi: "जीवंत शिल्प की 3D यात्रा",
    bodyEn:
      "Scroll slowly to fly through the craft heritage of Kashi, Lucknow, Moradabad, Firozabad, and Khurja — or drag anywhere to tilt the scene.",
    bodyHi:
      "काशी, लखनऊ, मुरादाबाद, फ़िरोज़ाबाद और खुर्जा की शिल्प विरासत में उड़ने के लिए धीरे-धीरे स्क्रॉल करें।",
    camPos: [0, 0.3, 6.2],
    lookAt: [0, 0, 0],
  },
  {
    id: "lucknow",
    numeral: "01",
    kickerEn: "Lucknow · Awadh",
    kickerHi: "लखनऊ · अवध",
    titleEn: "Chikankari — Shadow on Muslin",
    titleHi: "चिकनकारी — मलमल पर छाया",
    bodyEn:
      "Thirty-two delicate hand stitches turn quiet ivory cotton into living lace inside the courtyards of Chowk.",
    bodyHi:
      "चौक की शांत आंगनों में बत्तीस बारीक टांके सादे मलमल को जीवंत कला में बदल देते हैं।",
    href: "/products?category=chikankari",
    ctaEn: "Explore Chikankari",
    ctaHi: "चिकनकारी देखें",
    camPos: [-6.8, 0.6, 5.2],
    lookAt: [-7.2, 0.1, -1.5],
  },
  {
    id: "varanasi",
    numeral: "02",
    kickerEn: "Varanasi · Kashi",
    kickerHi: "वाराणसी · काशी",
    titleEn: "Banarasi Silk — Gold on Timber",
    titleHi: "बनारसी सिल्क — करघे पर सोना",
    bodyEn:
      "Pure mulberry silk and antique gold zari woven on wooden pit looms across Madanpura, one patient throw at a time.",
    bodyHi:
      "मदनपुरा के लकड़ी के करघों पर शुद्ध रेशम और प्राचीन सोने की ज़री की बुनाई।",
    href: "/products?category=banarasi-silk",
    ctaEn: "Explore Banarasi Silk",
    ctaHi: "बनारसी सिल्क देखें",
    camPos: [0.3, 0.5, -6.2],
    lookAt: [0, 0.2, -13.2],
  },
  {
    id: "moradabad",
    numeral: "03",
    kickerEn: "Moradabad · Rohilkhand",
    kickerHi: "मुरादाबाद · रोहिलखंड",
    titleEn: "Brassware — Hammered Light",
    titleHi: "पीतल शिल्प — गढ़ी हुई चमक",
    bodyEn:
      "Solid heirloom brass shaped by fire and anvil, hand-etched with timeless floral geometry that warms with every decade.",
    bodyHi:
      "आग और छेनी से गढ़े गए ठोस पीतल के दीये और थालियाँ, जो हर दशक के साथ और निखरती हैं।",
    href: "/products?category=brassware",
    ctaEn: "Explore Brassware",
    ctaHi: "पीतल शिल्प देखें",
    camPos: [8.4, 1.0, -5.0],
    lookAt: [8.2, 0.0, -11.5],
  },
  {
    id: "firozabad-khurja",
    numeral: "04",
    kickerEn: "Firozabad & Khurja",
    kickerHi: "फ़िरोज़ाबाद एवं खुर्जा",
    titleEn: "Blown Amber & Indigo Clay",
    titleHi: "कांच की आभा और नीली मिट्टी",
    bodyEn:
      "Molten glass shaped with a single breath meets wheel-thrown ceramic vessels glazed in indigo and fired in heritage kilns.",
    bodyHi:
      "एक सांस में ढला एम्बर कांच और चाक पर गढ़े गए नीले सिरेमिक बर्तन।",
    href: "/products?category=khurja-pottery",
    ctaEn: "Explore Glass & Pottery",
    ctaHi: "कांच व पॉटरी देखें",
    camPos: [0, 1.15, -18.2],
    lookAt: [0, 0.1, -24.8],
  },
];

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (c.getContext("webgl") || c.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function Story3DWorld() {
  const { lang } = useKarigar();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [webglOk, setWebglOk] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);
  const targetProgressRef = useRef(0);

  const jumpToBeat = (index: number) => {
    const el = wrapperRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(CHAPTER_BEATS.length - 1, index));
    const maxScroll = el.offsetHeight - window.innerHeight;
    const targetY = el.offsetTop + (clamped / (CHAPTER_BEATS.length - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useEffect(() => {
    const host = canvasHostRef.current;
    const wrapper = wrapperRef.current;
    if (!host || !wrapper) return;

    if (!hasWebGL()) {
      setWebglOk(false);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeae0cd);
    scene.fog = new THREE.FogExp2(0xeae0cd, 0.032);

    const camera = new THREE.PerspectiveCamera(
      46,
      host.clientWidth / host.clientHeight,
      0.1,
      90
    );
    camera.position.set(...CHAPTER_BEATS[0].camPos);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    // Warm museum lighting rig
    const hemi = new THREE.HemisphereLight(0xfff6e5, 0x8d6e4f, 0.9);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff1d6, 1.85);
    sun.position.set(8, 12, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    scene.add(sun);

    const warmRim = new THREE.PointLight(0xd98218, 28, 30);
    warmRim.position.set(-4, 3, -10);
    scene.add(warmRim);

    const brassGlow = new THREE.PointLight(0xb85324, 24, 22);
    brassGlow.position.set(8.2, 2.5, -10);
    scene.add(brassGlow);

    const clayGlow = new THREE.PointLight(0x283f54, 14, 20);
    clayGlow.position.set(-2.5, 2.5, -24);
    scene.add(clayGlow);

    const loader = new THREE.TextureLoader();
    const disposables: { dispose: () => void }[] = [];

    const makeFramedMonolith = (
      imgPath: string,
      w: number,
      h: number,
      pos: [number, number, number],
      rotY = 0
    ) => {
      const group = new THREE.Group();
      const tex = loader.load(imgPath);
      tex.colorSpace = THREE.SRGBColorSpace;
      disposables.push(tex);

      const frameGeo = new THREE.BoxGeometry(w + 0.34, h + 0.34, 0.18);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x2b211a,
        roughness: 0.45,
        metalness: 0.35,
      });
      const matGeo = new THREE.BoxGeometry(w + 0.16, h + 0.16, 0.2);
      const matMat = new THREE.MeshStandardMaterial({
        color: 0xfbf7ee,
        roughness: 0.9,
      });
      const artGeo = new THREE.PlaneGeometry(w, h);
      const artMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.65,
      });
      disposables.push(frameGeo, frameMat, matGeo, matMat, artGeo, artMat);

      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.castShadow = true;
      const mount = new THREE.Mesh(matGeo, matMat);
      const artFront = new THREE.Mesh(artGeo, artMat);
      artFront.position.z = 0.105;
      const artBack = new THREE.Mesh(artGeo, artMat);
      artBack.position.z = -0.105;
      artBack.rotation.y = Math.PI;

      // Brass corner pins
      const pinGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.24, 12);
      const pinMat = new THREE.MeshStandardMaterial({
        color: 0xc9923d,
        metalness: 0.85,
        roughness: 0.25,
      });
      disposables.push(pinGeo, pinMat);
      const corners = [
        [-w / 2 - 0.12, h / 2 + 0.12],
        [w / 2 + 0.12, h / 2 + 0.12],
        [-w / 2 - 0.12, -h / 2 - 0.12],
        [w / 2 + 0.12, -h / 2 - 0.12],
      ];
      corners.forEach(([cx, cy]) => {
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.rotation.x = Math.PI / 2;
        pin.position.set(cx, cy, 0);
        group.add(pin);
      });

      group.add(frame, mount, artFront, artBack);
      group.position.set(...pos);
      group.rotation.y = rotY;
      scene.add(group);
      return group;
    };

    // Subtle arched gallery floor grid linework (gives unmistakable 3D spatial depth!)
    const floorGeo = new THREE.PlaneGeometry(80, 90);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xe3d7c1,
      roughness: 0.92,
      metalness: 0.02,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -2.5, -12);
    floor.receiveShadow = true;
    scene.add(floor);
    disposables.push(floorGeo, floorMat);

    // Pedestal helper
    const pedGeo = new THREE.CylinderGeometry(1.15, 1.32, 1.1, 32);
    const pedMat = new THREE.MeshStandardMaterial({
      color: 0xf7f1e5,
      roughness: 0.82,
    });
    const trimGeo = new THREE.TorusGeometry(1.18, 0.035, 12, 48);
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc28a36,
      metalness: 0.88,
      roughness: 0.24,
    });
    disposables.push(pedGeo, pedMat, trimGeo, brassMat);

    const makePedestal = (x: number, z: number) => {
      const g = new THREE.Group();
      const base = new THREE.Mesh(pedGeo, pedMat);
      base.receiveShadow = true;
      base.castShadow = true;
      const trim = new THREE.Mesh(trimGeo, brassMat);
      trim.rotation.x = Math.PI / 2;
      trim.position.y = 0.54;
      g.add(base, trim);
      g.position.set(x, -1.95, z);
      scene.add(g);
      return g;
    };

    // --- 00. PROLOGUE: Uploaded Uttar Pradesh Doodle floating monolith + halo ring ---
    const doodleMonolith = makeFramedMonolith(
      "/images/up-doodle-loader.jpg",
      3.1,
      3.85,
      [1.15, 0.15, 0],
      -0.16
    );
    const proRingGeo = new THREE.TorusGeometry(2.6, 0.032, 16, 100);
    const proRing = new THREE.Mesh(proRingGeo, brassMat);
    proRing.position.set(1.15, 0.15, -0.35);
    proRing.rotation.x = 0.3;
    scene.add(proRing);
    disposables.push(proRingGeo);

    // --- 01. LUCKNOW: Chikankari floating 3D gallery frame ---
    const chikanFrame = makeFramedMonolith(
      "/images/chikankari.jpg",
      3.6,
      2.7,
      [-7.2, 0.2, -1.5],
      0.24
    );
    makePedestal(-7.2, -1.5);

    // --- 02. VARANASI: Banarasi Silk + twin rotating brass zari rings ---
    const banarasiFrame = makeFramedMonolith(
      "/images/banarasi.jpg",
      4.1,
      3.0,
      [0, 0.3, -13.2],
      0
    );
    const zariRing1Geo = new THREE.TorusGeometry(2.9, 0.055, 16, 100);
    const zariRing1 = new THREE.Mesh(zariRing1Geo, brassMat);
    zariRing1.position.set(0, 0.3, -13.4);
    scene.add(zariRing1);
    const zariRing2Geo = new THREE.TorusGeometry(3.35, 0.028, 16, 100);
    const zariRing2 = new THREE.Mesh(zariRing2Geo, brassMat);
    zariRing2.position.set(0, 0.3, -13.55);
    scene.add(zariRing2);
    disposables.push(zariRing1Geo, zariRing2Geo);

    // --- 03. MORADABAD: Procedural 3D Sculpted Brass Kalash & Halo + Photo ---
    const brassProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.55, 0.05),
      new THREE.Vector2(0.92, 0.55),
      new THREE.Vector2(1.02, 1.05),
      new THREE.Vector2(0.75, 1.6),
      new THREE.Vector2(0.38, 1.92),
      new THREE.Vector2(0.58, 2.2),
      new THREE.Vector2(0.45, 2.3),
      new THREE.Vector2(0.18, 2.32),
    ];
    const kalashGeo = new THREE.LatheGeometry(brassProfile, 48);
    const kalash = new THREE.Mesh(kalashGeo, brassMat);
    kalash.position.set(8.2, -1.4, -11.5);
    kalash.castShadow = true;
    scene.add(kalash);
    makePedestal(8.2, -11.5);
    makeFramedMonolith("/images/brassware.jpg", 2.9, 2.15, [10.4, 0.55, -13.5], -0.45);
    disposables.push(kalashGeo);

    // --- 04. FIROZABAD & KHURJA: Translucent Amber Glass + Indigo Ceramic ---
    const glassProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.42, 0.03),
      new THREE.Vector2(0.76, 0.72),
      new THREE.Vector2(0.6, 1.55),
      new THREE.Vector2(0.26, 2.15),
      new THREE.Vector2(0.34, 2.35),
      new THREE.Vector2(0.28, 2.38),
    ];
    const glassGeo = new THREE.LatheGeometry(glassProfile, 40);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe38a24,
      roughness: 0.12,
      metalness: 0.08,
      transmission: 0.45,
      transparent: true,
      opacity: 0.88,
    });
    const amberVase = new THREE.Mesh(glassGeo, glassMat);
    amberVase.position.set(-1.6, -1.4, -24.5);
    amberVase.castShadow = true;
    scene.add(amberVase);
    makePedestal(-1.6, -24.5);

    const potProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.65, 0.05),
      new THREE.Vector2(0.95, 0.6),
      new THREE.Vector2(0.88, 1.25),
      new THREE.Vector2(0.42, 1.72),
      new THREE.Vector2(0.52, 1.98),
    ];
    const potGeo = new THREE.LatheGeometry(potProfile, 40);
    const potMat = new THREE.MeshStandardMaterial({
      color: 0x263f57,
      roughness: 0.25,
      metalness: 0.18,
    });
    const khurjaPot = new THREE.Mesh(potGeo, potMat);
    khurjaPot.position.set(1.6, -1.4, -24.5);
    khurjaPot.castShadow = true;
    scene.add(khurjaPot);
    makePedestal(1.6, -24.5);

    makeFramedMonolith("/images/pottery.jpg", 3.1, 2.3, [0, 0.95, -27.2], 0);
    disposables.push(glassGeo, glassMat, potGeo, potMat);

    // Floating warm marigold & gold zari dust motes
    const moteCount = 360;
    const positions = new Float32Array(moteCount * 3);
    const colors = new Float32Array(moteCount * 3);
    const cPalette = [
      new THREE.Color(0xd98218),
      new THREE.Color(0xb85324),
      new THREE.Color(0xc9923d),
    ];
    for (let i = 0; i < moteCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = (Math.random() - 0.2) * 10;
      positions[i * 3 + 2] = Math.random() * -34 + 6;
      const col = cPalette[i % cPalette.length];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    moteGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);
    disposables.push(moteGeo, moteMat);

    // Scroll & interactive drag/pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const lookTarget = new THREE.Vector3(...CHAPTER_BEATS[0].lookAt);
    const desiredCam = new THREE.Vector3(...CHAPTER_BEATS[0].camPos);
    const desiredLook = new THREE.Vector3(...CHAPTER_BEATS[0].lookAt);
    let smoothProgress = 0;

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const total = Math.max(1, wrapper.offsetHeight - window.innerHeight);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      const p = scrolled / total;
      targetProgressRef.current = p;
      setScrollPct(Math.round(p * 100));
      const idx = Math.min(
        CHAPTER_BEATS.length - 1,
        Math.round(p * (CHAPTER_BEATS.length - 1))
      );
      setActiveBeat(idx);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      if (!host) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    let raf = 0;
    const clock = new THREE.Clock();

    const lerpVec = (a: [number, number, number], b: [number, number, number], t: number, out: THREE.Vector3) => {
      out.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
    };

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      smoothProgress += (targetProgressRef.current - smoothProgress) * 0.075;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      const scaled = smoothProgress * (CHAPTER_BEATS.length - 1);
      const i0 = Math.min(CHAPTER_BEATS.length - 2, Math.floor(scaled));
      const localT = scaled - i0;
      const eased = localT * localT * (3 - 2 * localT); // smoothstep

      lerpVec(CHAPTER_BEATS[i0].camPos, CHAPTER_BEATS[i0 + 1].camPos, eased, desiredCam);
      lerpVec(CHAPTER_BEATS[i0].lookAt, CHAPTER_BEATS[i0 + 1].lookAt, eased, desiredLook);

      desiredCam.x += pointer.x * 0.85;
      desiredCam.y += pointer.y * 0.4;

      camera.position.lerp(desiredCam, 0.09);
      lookTarget.lerp(desiredLook, 0.09);
      camera.lookAt(lookTarget);

      if (!prefersReducedMotion) {
        doodleMonolith.position.y = 0.15 + Math.sin(elapsed * 0.7) * 0.12;
        doodleMonolith.rotation.y = -0.16 + Math.sin(elapsed * 0.4) * 0.08 + pointer.x * 0.12;
        proRing.rotation.z = elapsed * 0.12;

        chikanFrame.position.y = 0.2 + Math.sin(elapsed * 0.8 + 1) * 0.1;
        banarasiFrame.position.y = 0.3 + Math.sin(elapsed * 0.65) * 0.1;
        zariRing1.rotation.z = elapsed * 0.18;
        zariRing2.rotation.z = -elapsed * 0.12;
        zariRing2.rotation.y = elapsed * 0.1;

        kalash.rotation.y = elapsed * 0.38;
        amberVase.rotation.y = -elapsed * 0.3;
        khurjaPot.rotation.y = elapsed * 0.26;
        motes.rotation.y = Math.sin(elapsed * 0.08) * 0.06;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const current = CHAPTER_BEATS[activeBeat] || CHAPTER_BEATS[0];

  if (!webglOk) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <img
          src="/images/up-doodle-loader.jpg"
          alt="Uttar Pradesh heritage illustration"
          className="mx-auto max-w-sm mix-blend-multiply"
        />
        <p className="font-serif text-xl mt-4 text-ink">WebGL unavailable — scroll to explore the catalogue below.</p>
      </section>
    );
  }

  return (
    <div ref={wrapperRef} className="relative h-[460vh] w-full">
      {/* Pinned Full-Viewport 3D Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div ref={canvasHostRef} className="absolute inset-0 w-full h-full" />

        {/* Subtle bottom-left floating story narration — NEVER blocks the 3D scene */}
        <div className="absolute bottom-8 left-5 right-5 md:bottom-12 md:left-10 md:right-auto md:max-w-md z-20 pointer-events-auto">
          <div className="bg-cream/85 backdrop-blur-md border-[1.5px] border-ink shadow-[4px_4px_0_rgba(36,29,23,0.18)] p-5 md:p-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta font-bold">
                Chapter {current.numeral} · {lang === "en" ? current.kickerEn : current.kickerHi}
              </span>
              <span className="font-mono text-[10px] text-sepia">{scrollPct}%</span>
            </div>

            <h2 className="font-serif text-2xl md:text-3xl font-bold text-ink leading-tight">
              {lang === "en" ? current.titleEn : current.titleHi}
            </h2>

            <p className="font-serif text-sm text-sepia leading-relaxed mt-2">
              {lang === "en" ? current.bodyEn : current.bodyHi}
            </p>

            <div className="mt-4 pt-3 border-t border-dashed border-ink/25 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2">
                {current.href ? (
                  <Link href={current.href} className="btn-letterpress py-2 px-3.5 text-[10px]">
                    {lang === "en" ? current.ctaEn : current.ctaHi}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => jumpToBeat(1)}
                    className="btn-letterpress py-2 px-3.5 text-[10px]"
                  >
                    {lang === "en" ? "Fly Into Story" : "यात्रा शुरू करें"}
                    <ArrowDown className="w-3 h-3" />
                  </button>
                )}
                {activeBeat === 0 && (
                  <Link href="/artisan?tab=register" className="btn-archive py-2 px-3 text-[10px]">
                    <Feather className="w-3 h-3 text-terracotta" />
                    {lang === "en" ? "Join" : "जुड़ें"}
                  </Link>
                )}
              </div>

              <div className="flex gap-1.5">
                <button
                  type="button"
                  disabled={activeBeat === 0}
                  onClick={() => jumpToBeat(activeBeat - 1)}
                  className="btn-archive py-1.5 px-2.5 disabled:opacity-35"
                  aria-label="Previous chapter"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={activeBeat === CHAPTER_BEATS.length - 1}
                  onClick={() => jumpToBeat(activeBeat + 1)}
                  className="btn-archive py-1.5 px-2.5 disabled:opacity-35"
                  aria-label="Next chapter"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal right-edge 3D chapter scrubber */}
        <div className="hidden md:flex absolute right-7 top-1/2 -translate-y-1/2 z-20 flex-col gap-2.5">
          {CHAPTER_BEATS.map((beat, idx) => (
            <button
              key={beat.id}
              type="button"
              onClick={() => jumpToBeat(idx)}
              className={`group flex items-center justify-end gap-2 text-right`}
              aria-label={`Jump to ${beat.titleEn}`}
            >
              <span
                className={`font-mono text-[9.5px] uppercase tracking-[0.16em] px-1.5 py-0.5 bg-cream/85 border border-ink/25 transition-opacity ${
                  idx === activeBeat ? "opacity-100 text-terracotta font-bold" : "opacity-0 group-hover:opacity-100 text-sepia"
                }`}
              >
                {beat.numeral}
              </span>
              <span
                className={`w-3 h-3 border border-ink transition-all ${
                  idx === activeBeat ? "bg-terracotta scale-125" : "bg-cream/80 hover:bg-marigold"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Subtle progress bar along the bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-ink/10 z-20">
          <div
            className="h-full bg-gradient-to-r from-terracotta via-marigold to-indigo transition-all duration-150"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
