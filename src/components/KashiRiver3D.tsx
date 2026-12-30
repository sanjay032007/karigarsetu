"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

gsap.registerPlugin(ScrollTrigger);

interface StoryChapter {
  id: string;
  cam: [number, number, number];
  look: [number, number, number];
}

const CHAPTERS: StoryChapter[] = [
  { id: "band-kashi", cam: [0.6, 2.5, 16.5], look: [0, 1.7, -8] },
  { id: "band-lucknow", cam: [-1.0, 2.2, 8.0], look: [-3.5, 1.9, 1.0] },
  { id: "band-varanasi", cam: [1.0, 2.2, 2.2], look: [3.5, 1.9, -4.8] },
  { id: "band-moradabad", cam: [-1.0, 2.2, -3.8], look: [-3.5, 1.78, -10.8] },
  { id: "band-firozabad", cam: [1.0, 2.2, -9.6], look: [3.5, 1.82, -16.6] },
  { id: "band-khurja", cam: [1.0, 2.1, -12.6], look: [-1.8, 1.65, -22.6] },
];

// =========================================================================
// Procedural High-Craft PBR CanvasTextures (UP Heritage Patterns)
// =========================================================================

function makeChikankariTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#faf3e4";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven linen warp & weft
  ctx.strokeStyle = "rgba(122, 132, 80, 0.08)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 4) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }

  ctx.translate(256, 256);
  // Concentric stitched mandala rings
  ctx.strokeStyle = "rgba(184, 92, 56, 0.55)";
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 5]);
  ctx.beginPath(); ctx.arc(0, 0, 198, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(122, 132, 80, 0.6)";
  ctx.lineWidth = 2.5;
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.arc(0, 0, 118, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  // 12 radial Chikankari petal eyelets
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((i / 12) * Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? "rgba(184, 92, 56, 0.25)" : "rgba(201, 151, 62, 0.28)";
    ctx.strokeStyle = i % 2 === 0 ? "#b85c38" : "#c9973e";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, -155, 16, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner seed dot (Phanda stitch)
    ctx.fillStyle = "#7a8450";
    ctx.beginPath(); ctx.arc(0, -155, 5, 0, Math.PI * 2); ctx.fill();

    // Smaller inner lotus petals
    ctx.fillStyle = "rgba(245, 235, 215, 0.9)";
    ctx.strokeStyle = "#7a8450";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -76, 11, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Central stitched rosette
  ctx.fillStyle = "#c9973e";
  ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#faf3e4";
  ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBanarasiZariTextures(): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = 512; b.height = 512;
  const bctx = b.getContext("2d")!;

  ctx.fillStyle = "#b85c38"; // Terracotta silk ground
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#404040";
  bctx.fillRect(0, 0, 512, 512);

  // Horizontal silk thread micro-stripes
  for (let y = 0; y < 512; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? "rgba(150, 70, 39, 0.35)" : "rgba(255, 210, 175, 0.08)";
    ctx.fillRect(0, y, 512, 1.5);
  }

  // Repeating Ochre gold zari diamond jaal & floral butis
  ctx.strokeStyle = "#c9973e";
  ctx.lineWidth = 4;
  bctx.strokeStyle = "#efefef";
  bctx.lineWidth = 5;
  const step = 64;
  for (let y = 0; y <= 512; y += step) {
    for (let x = 0; x <= 512; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, y - step / 2);
      ctx.lineTo(x + step / 2, y);
      ctx.lineTo(x, y + step / 2);
      ctx.lineTo(x - step / 2, y);
      ctx.closePath();
      ctx.stroke();

      bctx.beginPath();
      bctx.moveTo(x, y - step / 2);
      bctx.lineTo(x + step / 2, y);
      bctx.lineTo(x, y + step / 2);
      bctx.lineTo(x - step / 2, y);
      bctx.closePath();
      bctx.stroke();

      ctx.fillStyle = "#e3b860";
      ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
      bctx.fillStyle = "#ffffff";
      bctx.beginPath(); bctx.arc(x, y, 7, 0, Math.PI * 2); bctx.fill();
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 1.4);

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 1.4);
  return { map, bumpMap };
}

function makeHammeredBrassBump(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 512, 512);
  // Hand-hammered artisan dimples
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 6 + Math.random() * 12;
    const grad = ctx.createRadialGradient(x, y, 1, x, y, r);
    grad.addColorStop(0, "rgba(35,35,35,0.45)");
    grad.addColorStop(0.85, "rgba(190,190,190,0.35)");
    grad.addColorStop(1, "rgba(128,128,128,0)");
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function makeKhurjaCeramicTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#f5ebd7"; // Milky Cream glazed stoneware
  ctx.fillRect(0, 0, 512, 512);

  // Horizontal Olive & Ochre rim bands
  ctx.fillStyle = "#7a8450";
  ctx.fillRect(0, 56, 512, 20);
  ctx.fillRect(0, 412, 512, 18);
  ctx.fillStyle = "#c9973e";
  ctx.fillRect(0, 82, 512, 8);
  ctx.fillRect(0, 398, 512, 8);

  // Hand-painted botanical Khurja blooms along the belly
  for (let x = 32; x < 512; x += 64) {
    // Terracotta flower bud
    ctx.fillStyle = "#b85c38";
    ctx.beginPath(); ctx.arc(x, 240, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#c9973e";
    ctx.beginPath(); ctx.arc(x, 240, 7, 0, Math.PI * 2); ctx.fill();

    // Olive flanking leaves
    ctx.fillStyle = "#7a8450";
    ctx.beginPath(); ctx.ellipse(x - 24, 266, 16, 7, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 24, 266, 16, 7, 0.5, 0, Math.PI * 2); ctx.fill();

    // Sweeping vine connector
    ctx.strokeStyle = "#7a8450";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 32, 290);
    ctx.quadraticCurveTo(x, 315, x + 32, 290);
    ctx.stroke();

    // Tiny Ochre berry dots
    ctx.fillStyle = "#c9973e";
    ctx.beginPath(); ctx.arc(x + 32, 210, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 32, 192, 3, 0, Math.PI * 2); ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function KashiRiver3D() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    while (host.firstChild) host.removeChild(host.firstChild);

    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5ebd7);
    scene.fog = new THREE.Fog(0xf5ebd7, 22, 64);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 120);
    camera.position.set(...CHAPTERS[0].cam);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, true);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(obj: T): T => {
      disposables.push(obj);
      return obj;
    };

    // Real CC0 Poly Haven 1k HDRI
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    new RGBELoader().load(
      "/assets/hdri/kashi_dusk_1k.hdr",
      (hdrTex) => {
        const envMap = pmrem.fromEquirectangular(hdrTex).texture;
        scene.environment = envMap;
        scene.environmentIntensity = 0.78;
        track(envMap);
        hdrTex.dispose();
        pmrem.dispose();
      },
      undefined,
      () => pmrem.dispose()
    );

    // Three-point studio daylight rig
    scene.add(new THREE.HemisphereLight(0xfffaf0, 0xcab89c, 1.15));
    const keySun = new THREE.DirectionalLight(0xfff2dc, 1.7);
    keySun.position.set(12, 18, 14);
    keySun.castShadow = true;
    keySun.shadow.mapSize.width = 1024;
    keySun.shadow.mapSize.height = 1024;
    scene.add(keySun);
    const warmRim = new THREE.DirectionalLight(0xc9973e, 0.85);
    warmRim.position.set(-10, 10, -12);
    scene.add(warmRim);

    // Procedural PBR textures
    const chikanTex = track(makeChikankariTexture());
    const banarasi = makeBanarasiZariTextures();
    track(banarasi.map); track(banarasi.bumpMap);
    const brassBump = track(makeHammeredBrassBump());
    const khurjaTex = track(makeKhurjaCeramicTexture());

    // Core Materials
    const ochreMetal = track(
      new THREE.MeshStandardMaterial({
        color: 0xc9973e,
        metalness: 0.9,
        roughness: 0.22,
        bumpMap: brassBump,
        bumpScale: 0.025,
        envMapIntensity: 1.35,
      })
    );
    const polishedBrass = track(
      new THREE.MeshStandardMaterial({
        color: 0xd4a44a,
        metalness: 0.94,
        roughness: 0.14,
        envMapIntensity: 1.4,
      })
    );
    const terracottaMat = track(
      new THREE.MeshStandardMaterial({ color: 0xb85c38, roughness: 0.58, metalness: 0.06 })
    );
    const oliveGlaze = track(
      new THREE.MeshPhysicalMaterial({
        color: 0x7a8450,
        roughness: 0.2,
        metalness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.12,
      })
    );
    const creamMat = track(
      new THREE.MeshStandardMaterial({ color: 0xfaf3e4, roughness: 0.84, metalness: 0.02 })
    );
    const teakMat = track(
      new THREE.MeshStandardMaterial({ color: 0x6b4a33, roughness: 0.48, metalness: 0.06 })
    );
    const flameMat = track(new THREE.MeshBasicMaterial({ color: 0xffc668 }));

    // Clean gallery floor (zero distracting rail lines)
    const floorGeo = track(new THREE.PlaneGeometry(92, 112));
    const floorMat = track(
      new THREE.MeshPhysicalMaterial({
        color: 0xe6d9c1,
        roughness: 0.36,
        metalness: 0.08,
      })
    );
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.4, -10);
    floor.receiveShadow = true;
    scene.add(floor);

    // Museum plinth helper
    const plinthGeo = track(new THREE.CylinderGeometry(1.55, 1.75, 0.72, 48));
    const plinthRimGeo = track(new THREE.TorusGeometry(1.56, 0.05, 14, 72));
    const createPlinth = (x: number, z: number) => {
      const p = new THREE.Group();
      const base = new THREE.Mesh(plinthGeo, creamMat);
      base.receiveShadow = true;
      base.castShadow = true;
      const rim = new THREE.Mesh(plinthRimGeo, polishedBrass);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.35;
      p.add(base, rim);
      p.position.set(x, -0.02, z);
      scene.add(p);
    };

    const artifacts: THREE.Group[] = [];

    // 01 · LUCKNOW CHIKANKARI — Hand-stitched Mandala Hoop, Brass Screw & Thread Tail
    const chikanGroup = new THREE.Group();
    const hoopOuter = new THREE.Mesh(track(new THREE.TorusGeometry(1.38, 0.11, 24, 72)), teakMat);
    const hoopInner = new THREE.Mesh(track(new THREE.TorusGeometry(1.26, 0.055, 18, 72)), polishedBrass);
    const muslinMat = track(
      new THREE.MeshPhysicalMaterial({
        map: chikanTex,
        roughness: 0.9,
        sheen: 0.65,
        sheenColor: new THREE.Color(0xc9973e),
      })
    );
    const clothGeo = track(new THREE.CircleGeometry(1.25, 64));
    const clothFront = new THREE.Mesh(clothGeo, muslinMat);
    clothFront.position.z = 0.025;
    const clothBack = new THREE.Mesh(clothGeo, muslinMat);
    clothBack.position.z = -0.025;
    clothBack.rotation.y = Math.PI;

    // Brass tension clasp + wingnut
    const screw = new THREE.Mesh(track(new THREE.CylinderGeometry(0.08, 0.08, 0.45, 16)), polishedBrass);
    screw.rotation.z = Math.PI / 2; screw.position.set(0, 1.5, 0);
    const wing = new THREE.Mesh(track(new THREE.BoxGeometry(0.06, 0.24, 0.18)), polishedBrass);
    wing.position.set(0.24, 1.5, 0);

    // Poised needle + gracefully trailing Terracotta silk thread
    const needle = new THREE.Mesh(track(new THREE.ConeGeometry(0.032, 1.35, 12)), polishedBrass);
    needle.position.set(0.32, 0.08, 0.34);
    needle.rotation.set(0.38, 0.2, -0.78);
    const threadCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.75, 0.56, 0.56),
      new THREE.Vector3(1.15, 0.15, 0.72),
      new THREE.Vector3(1.08, -0.45, 0.58),
      new THREE.Vector3(1.18, -0.82, 0.42),
    ]);
    const thread = new THREE.Mesh(track(new THREE.TubeGeometry(threadCurve, 28, 0.018, 8, false)), terracottaMat);
    const spool = new THREE.Mesh(track(new THREE.CylinderGeometry(0.26, 0.26, 0.58, 28)), terracottaMat);
    spool.position.set(1.18, -1.02, 0.42);
    const spRimGeo = track(new THREE.CylinderGeometry(0.31, 0.31, 0.055, 28));
    const spTop = new THREE.Mesh(spRimGeo, teakMat); spTop.position.set(1.18, -0.72, 0.42);
    const spBot = new THREE.Mesh(spRimGeo, teakMat); spBot.position.set(1.18, -1.32, 0.42);

    chikanGroup.add(hoopOuter, hoopInner, clothFront, clothBack, screw, wing);
    chikanGroup.position.set(-4.2, 2.02, 1.0);
    chikanGroup.rotation.x = -0.06;
    scene.add(chikanGroup);
    createPlinth(-4.2, 1.0);
    artifacts.push(chikanGroup);

    // 02 · VARANASI BANARASI SILK — Draped Saree Silk Bolt with Gold Zari Border
    const silkGroup = new THREE.Group();
    const brocadeMat = track(
      new THREE.MeshPhysicalMaterial({
        map: banarasi.map,
        bumpMap: banarasi.bumpMap,
        bumpScale: 0.032,
        roughness: 0.38,
        metalness: 0.32,
        sheen: 0.9,
        sheenColor: new THREE.Color(0xc9973e),
      })
    );
    // Iconic horizontal rolled Banarasi silk saree bolt standing at an artful tilt
    const boltBody = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.68, 0.68, 2.55, 52)),
      brocadeMat
    );
    boltBody.castShadow = true;
    boltBody.rotation.z = 0.24;

    // Gleaming antique gold zari borders along both saree selvedges
    const zariBorderGeo = track(new THREE.CylinderGeometry(0.695, 0.695, 0.28, 52));
    const zbTop = new THREE.Mesh(zariBorderGeo, polishedBrass);
    zbTop.position.set(-0.24, 1.0, 0);
    zbTop.rotation.z = 0.24;
    const zbBot = new THREE.Mesh(zariBorderGeo, polishedBrass);
    zbBot.position.set(0.24, -1.0, 0);
    zbBot.rotation.z = 0.24;

    // Inner rolled silk core visible at top & bottom ends
    const coreGeo = track(new THREE.CylinderGeometry(0.18, 0.18, 2.6, 28));
    const core = new THREE.Mesh(coreGeo, teakMat);
    core.rotation.z = 0.24;

    silkGroup.add(boltBody, zbTop, zbBot, core);
    silkGroup.position.set(4.2, 1.85, -4.8);
    scene.add(silkGroup);
    createPlinth(4.2, -4.8);
    artifacts.push(silkGroup);

    // 03 · MORADABAD BRASSWARE — Hand-Hammered Brass Kalash on Thali + Glowing Diyas
    const brassGroup = new THREE.Group();
    const tray = new THREE.Mesh(track(new THREE.CylinderGeometry(1.42, 1.24, 0.1, 48)), polishedBrass);
    tray.position.y = -1.24;
    tray.receiveShadow = true;

    const kalashProf = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.58, 0.04),
      new THREE.Vector2(0.96, 0.55),
      new THREE.Vector2(1.08, 1.12),
      new THREE.Vector2(0.84, 1.66),
      new THREE.Vector2(0.42, 1.98),
      new THREE.Vector2(0.66, 2.28),
      new THREE.Vector2(0.58, 2.4),
      new THREE.Vector2(0.24, 2.4),
    ];
    const kalash = new THREE.Mesh(track(new THREE.LatheGeometry(kalashProf, 56)), ochreMetal);
    kalash.position.y = -1.2;
    kalash.castShadow = true;

    const kRing1 = new THREE.Mesh(track(new THREE.TorusGeometry(1.07, 0.045, 14, 56)), terracottaMat);
    kRing1.rotation.x = Math.PI / 2; kRing1.position.y = -0.1;
    const kRing2 = new THREE.Mesh(track(new THREE.TorusGeometry(0.98, 0.032, 14, 56)), oliveGlaze);
    kRing2.rotation.x = Math.PI / 2; kRing2.position.y = 0.25;
    const finial = new THREE.Mesh(track(new THREE.SphereGeometry(0.32, 28, 22)), polishedBrass);
    finial.scale.set(1, 1.28, 1); finial.position.y = 1.32;

    // Twin oil diyas with glowing wick flames
    const diyaGeo = track(new THREE.CylinderGeometry(0.3, 0.15, 0.14, 24));
    const wickGeo = track(new THREE.ConeGeometry(0.055, 0.18, 10));
    const diyaL = new THREE.Mesh(diyaGeo, polishedBrass); diyaL.position.set(-1.02, -1.12, 0.42);
    const flameL = new THREE.Mesh(wickGeo, flameMat); flameL.position.set(-1.02, -0.96, 0.42);
    const diyaR = new THREE.Mesh(diyaGeo, polishedBrass); diyaR.position.set(1.02, -1.12, 0.42);
    const flameR = new THREE.Mesh(wickGeo, flameMat); flameR.position.set(1.02, -0.96, 0.42);

    brassGroup.add(kalash, kRing1, kRing2, finial);
    brassGroup.position.set(-4.2, 1.65, -10.8);
    scene.add(brassGroup);
    createPlinth(-4.2, -10.8);
    artifacts.push(brassGroup);

    // 04 · FIROZABAD GLASSWARE — High-Clarity Blown Glass Trio on Brass Coaster
    const glassGroup = new THREE.Group();
    const coaster = new THREE.Mesh(track(new THREE.CylinderGeometry(1.38, 1.32, 0.08, 48)), polishedBrass);
    coaster.position.y = -1.24;

    const makeGlass = (hex: number) =>
      track(
        new THREE.MeshPhysicalMaterial({
          color: hex,
          roughness: 0.06,
          metalness: 0.03,
          transmission: 0.68,
          thickness: 0.55,
          ior: 1.52,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          transparent: true,
          opacity: 0.94,
        })
      );

    const tallProf = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.38, 0.03),
      new THREE.Vector2(0.64, 0.72),
      new THREE.Vector2(0.42, 1.55),
      new THREE.Vector2(0.24, 2.28),
      new THREE.Vector2(0.36, 2.55),
      new THREE.Vector2(0.3, 2.58),
    ];
    const tallVase = new THREE.Mesh(track(new THREE.LatheGeometry(tallProf, 56)), makeGlass(0xc9973e));
    tallVase.position.set(-0.32, -1.2, -0.1); tallVase.castShadow = true;

    const midProf = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.34, 0.03),
      new THREE.Vector2(0.68, 0.6),
      new THREE.Vector2(0.58, 1.22),
      new THREE.Vector2(0.26, 1.65),
      new THREE.Vector2(0.34, 1.82),
    ];
    const oliveVase = new THREE.Mesh(track(new THREE.LatheGeometry(midProf, 56)), makeGlass(0x7a8450));
    oliveVase.position.set(0.62, -1.2, 0.34); oliveVase.castShadow = true;

    const roundVase = new THREE.Mesh(track(new THREE.SphereGeometry(0.48, 36, 28)), makeGlass(0xb85c38));
    roundVase.scale.set(1, 0.9, 1); roundVase.position.set(-0.78, -0.78, 0.56);

    // Iconic Firozabad stacked glass bangles beside the blown amber vase
    const bangleGeo = track(new THREE.TorusGeometry(0.46, 0.048, 16, 48));
    const bangleColors = [0xb85c38, 0xc9973e, 0x7a8450, 0xc9973e, 0xb85c38];
    bangleColors.forEach((hex, idx) => {
      const bangle = new THREE.Mesh(bangleGeo, makeGlass(hex));
      bangle.rotation.x = Math.PI / 2;
      bangle.position.set(0.66, -1.12 + idx * 0.105, 0.38);
      glassGroup.add(bangle);
    });

    glassGroup.add(tallVase);
    glassGroup.position.set(4.2, 1.65, -16.6);
    scene.add(glassGroup);
    createPlinth(4.2, -16.6);
    artifacts.push(glassGroup);

    // 05 · KHURJA POTTERY — Hand-Painted Floral Glazed Pitcher & Bowl
    const potGroup = new THREE.Group();
    const khurjaMat = track(
      new THREE.MeshPhysicalMaterial({
        map: khurjaTex,
        roughness: 0.16,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      })
    );
    const pitchProf = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.54, 0.04),
      new THREE.Vector2(0.88, 0.58),
      new THREE.Vector2(0.76, 1.28),
      new THREE.Vector2(0.34, 1.72),
      new THREE.Vector2(0.5, 2.18),
      new THREE.Vector2(0.44, 2.24),
    ];
    const pitcher = new THREE.Mesh(track(new THREE.LatheGeometry(pitchProf, 56)), khurjaMat);
    pitcher.position.set(-0.28, -1.18, 0); pitcher.castShadow = true;

    const lipRing = new THREE.Mesh(track(new THREE.TorusGeometry(0.47, 0.032, 12, 44)), polishedBrass);
    lipRing.rotation.x = Math.PI / 2; lipRing.position.set(-0.28, 1.02, 0);

    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.72, 0.76, 0),
      new THREE.Vector3(-1.34, 0.45, 0),
      new THREE.Vector3(-1.32, -0.25, 0),
      new THREE.Vector3(-0.98, -0.58, 0),
    ]);
    const handle = new THREE.Mesh(track(new THREE.TubeGeometry(handleCurve, 28, 0.078, 14, false)), oliveGlaze);

    const bowlProf = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.32, 0.03),
      new THREE.Vector2(0.58, 0.25),
      new THREE.Vector2(0.64, 0.54),
      new THREE.Vector2(0.58, 0.56),
      new THREE.Vector2(0.45, 0.14),
    ];
    const bowl = new THREE.Mesh(track(new THREE.LatheGeometry(bowlProf, 48)), oliveGlaze);
    bowl.position.set(0.88, -1.18, 0.42); bowl.castShadow = true;

    // Fitted Olive glazed ceramic lid dome with Ochre knob finial
    const lid = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.44, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.52)),
      oliveGlaze
    );
    lid.position.set(-0.28, 1.0, 0);
    const knob = new THREE.Mesh(track(new THREE.SphereGeometry(0.12, 20, 16)), polishedBrass);
    knob.position.set(-0.28, 1.5, 0);

    potGroup.add(pitcher, lipRing, handle, lid, knob);
    potGroup.position.set(-2.8, 1.55, -22.6);
    scene.add(potGroup);
    createPlinth(-2.8, -22.6);
    artifacts.push(potGroup);

    // Minimal clean atmosphere — zero cluttering floating particles

    // Unified Lenis + GSAP ScrollTrigger + CatmullRomCurve3 camera spline
    const camCurve = new THREE.CatmullRomCurve3(CHAPTERS.map((c) => new THREE.Vector3(...c.cam)), false, "catmullrom", 0.45);
    const lookCurve = new THREE.CatmullRomCurve3(CHAPTERS.map((c) => new THREE.Vector3(...c.look)), false, "catmullrom", 0.45);

    const scrollProxy = { p: 0 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const camGoal = new THREE.Vector3();
    const lookGoal = new THREE.Vector3();
    const lookCurrent = new THREE.Vector3(...CHAPTERS[0].look);

    let lenis: Lenis | null = null;
    if (!prefersReducedMotion) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
    }

    const runwayEl = document.getElementById("story-scroll-runway") || document.body;
    const st = ScrollTrigger.create({
      trigger: runwayEl,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => { scrollProxy.p = Math.min(1, Math.max(0, self.progress)); },
    });

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, true);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    const updateTicker = (time: number) => {
      if (lenis) lenis.raf(time * 1000);
      const elapsed = clock.getElapsedTime();
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      camCurve.getPoint(scrollProxy.p, camGoal);
      lookCurve.getPoint(scrollProxy.p, lookGoal);
      camGoal.x += pointer.x * 0.42;
      camGoal.y += pointer.y * 0.16;

      camera.position.lerp(camGoal, 0.1);
      lookCurrent.lerp(lookGoal, 0.1);
      camera.lookAt(lookCurrent);

      if (!prefersReducedMotion) {
        artifacts.forEach((g, idx) => {
          g.rotation.y = (idx % 2 === 0 ? 0.35 : -0.35) + elapsed * 0.22 * (idx % 2 === 0 ? 1 : -1);
          g.position.y += Math.sin(elapsed * 0.72 + idx) * 0.001;
        });
      }

      renderer.render(scene, camera);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateTicker);
      st.kill();
      if (lenis) lenis.destroy();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      style={{ width: "100vw", height: "100vh" }}
      className="fixed inset-0 z-0 pointer-events-none bg-[#F5EBD7]"
      aria-hidden="true"
    />
  );
}
