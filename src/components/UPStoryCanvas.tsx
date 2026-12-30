"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface UPStoryCanvasProps {
  /** 0 = Chikankari, 1 = Banarasi, 2 = Brassware, 3 = Glassware, 4 = Pottery */
  activeCraftIndex: number;
}

const CRAFT_TEXTURES = [
  "/images/chikankari.jpg",
  "/images/banarasi.jpg",
  "/images/brassware.jpg",
  "/images/glassware.jpg",
  "/images/pottery.jpg",
];

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function UPStoryCanvas({ activeCraftIndex }: UPStoryCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const craftIndexRef = useRef(activeCraftIndex);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    craftIndexRef.current = activeCraftIndex;
  }, [activeCraftIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!supportsWebGL()) {
      setFallback(true);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xefe7d8, 0.048);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      80
    );
    camera.position.set(0, 0.4, 8.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Warm sunlit archival museum lighting (no dark neon/purple defaults)
    const ambient = new THREE.AmbientLight(0xfff5e4, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff0d4, 1.45);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd98218, 0.9);
    rimLight.position.set(-6, 2, -4);
    scene.add(rimLight);

    const gangaFill = new THREE.DirectionalLight(0x3a5670, 0.35);
    gangaFill.position.set(0, -5, 4);
    scene.add(gangaFill);

    const textureLoader = new THREE.TextureLoader();
    const disposables: { dispose: () => void }[] = [];

    // 1. Subtle floating marigold / antique gold zari dust motes (capped at 220)
    const moteCount = 220;
    const motePositions = new Float32Array(moteCount * 3);
    const moteColors = new Float32Array(moteCount * 3);
    const palette = [
      new THREE.Color(0xd98218), // marigold
      new THREE.Color(0xb85324), // Kashi terracotta
      new THREE.Color(0x9b7a44), // antique brass
    ];

    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 24;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 4;
      const c = palette[i % palette.length];
      moteColors[i * 3] = c.r;
      moteColors[i * 3 + 1] = c.g;
      moteColors[i * 3 + 2] = c.b;
    }

    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
    moteGeo.setAttribute("color", new THREE.BufferAttribute(moteColors, 3));
    const moteMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);
    disposables.push(moteGeo, moteMat);

    // 2. Decorative antique Moradabad brass halo rings framing the Kashi gallery
    const ringGeo = new THREE.TorusGeometry(3.4, 0.025, 16, 120);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xa67c3b,
      metalness: 0.78,
      roughness: 0.34,
      transparent: true,
      opacity: 0.42,
    });
    const haloRing = new THREE.Mesh(ringGeo, ringMat);
    haloRing.position.set(2.4, 0.2, -3.8);
    haloRing.rotation.x = 0.22;
    scene.add(haloRing);

    const innerRingGeo = new THREE.TorusGeometry(2.65, 0.015, 12, 96);
    const innerRing = new THREE.Mesh(innerRingGeo, ringMat);
    innerRing.position.set(2.4, 0.2, -4.1);
    innerRing.rotation.x = -0.35;
    scene.add(innerRing);
    disposables.push(ringGeo, innerRingGeo, ringMat);

    // 3. Sculptural handcrafted Khurja ceramic Lathe vase (floating archival artifact)
    const vaseProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.45, 0.02),
      new THREE.Vector2(0.68, 0.45),
      new THREE.Vector2(0.76, 0.95),
      new THREE.Vector2(0.54, 1.48),
      new THREE.Vector2(0.28, 1.78),
      new THREE.Vector2(0.36, 1.98),
      new THREE.Vector2(0.31, 2.02),
    ];
    const vaseGeo = new THREE.LatheGeometry(vaseProfile, 36);
    const vaseMat = new THREE.MeshStandardMaterial({
      color: 0x283f54, // Ganga indigo glaze
      roughness: 0.28,
      metalness: 0.14,
      transparent: true,
      opacity: 0.72,
    });
    const vaseMesh = new THREE.Mesh(vaseGeo, vaseMat);
    vaseMesh.position.set(-4.6, -1.5, -5.2);
    vaseMesh.rotation.z = 0.18;
    scene.add(vaseMesh);
    disposables.push(vaseGeo, vaseMat);

    // 4. Sculptural Firozabad amber glass vessel on right distance
    const glassProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.38, 0.02),
      new THREE.Vector2(0.62, 0.65),
      new THREE.Vector2(0.48, 1.35),
      new THREE.Vector2(0.22, 1.8),
      new THREE.Vector2(0.28, 1.95),
    ];
    const glassGeo = new THREE.LatheGeometry(glassProfile, 32);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd98218,
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.35,
      transparent: true,
      opacity: 0.62,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.set(5.4, -2.4, -7.2);
    glassMesh.rotation.z = -0.14;
    scene.add(glassMesh);
    disposables.push(glassGeo, glassMat);

    // 5. Curved gallery arc of 5 framed UP craft plates floating behind Chapter II
    const plateGroup = new THREE.Group();
    plateGroup.position.set(0, -0.4, -9.8);
    scene.add(plateGroup);

    const frameGeo = new THREE.BoxGeometry(2.55, 1.95, 0.06);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0xfcf9f2,
      roughness: 0.85,
      metalness: 0.05,
    });
    const imgGeo = new THREE.PlaneGeometry(2.3, 1.7);
    disposables.push(frameGeo, frameMat, imgGeo);

    const plates: THREE.Group[] = [];
    CRAFT_TEXTURES.forEach((src, i) => {
      const tex = textureLoader.load(src);
      tex.colorSpace = THREE.SRGBColorSpace;
      disposables.push(tex);

      const imgMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.82,
      });
      disposables.push(imgMat);

      const holder = new THREE.Group();
      const frame = new THREE.Mesh(frameGeo, frameMat);
      const art = new THREE.Mesh(imgGeo, imgMat);
      art.position.z = 0.036;
      holder.add(frame, art);

      const angle = (i - 2) * 0.48;
      holder.position.set(Math.sin(angle) * 6.2, (i % 2 === 0 ? 0.35 : -0.35), Math.cos(angle) * 2.2 - 2.2);
      holder.rotation.y = -angle * 0.72;
      plateGroup.add(holder);
      plates.push(holder);
    });

    // Pointer parallax & scroll progress state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const scrollState = { progress: 0, target: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollState.target = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth damped interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;
      scrollState.progress += (scrollState.target - scrollState.progress) * 0.06;

      const s = scrollState.progress;

      // Choreographed 3D camera journey tied to story chapters
      const targetCamX = Math.sin(s * Math.PI * 1.6) * 2.1 + pointer.x * 0.45;
      const targetCamY = 0.5 - s * 1.6 + pointer.y * 0.25;
      const targetCamZ = 8.8 - Math.sin(s * Math.PI) * 3.6;

      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;

      // Subtle look target shifts gently toward the active craft folio
      const craftShift = (craftIndexRef.current - 2) * 0.45 * (s > 0.2 && s < 0.7 ? 1 : 0.2);
      camera.lookAt(craftShift, -s * 0.65, -4.5);

      if (!prefersReducedMotion) {
        motes.rotation.y = elapsed * 0.02 + s * 0.55;
        motes.position.y = Math.sin(elapsed * 0.25) * 0.18;

        haloRing.rotation.z = elapsed * 0.04;
        innerRing.rotation.z = -elapsed * 0.06;

        vaseMesh.rotation.y = elapsed * 0.12 + s * 1.4;
        vaseMesh.position.y = -1.5 + Math.sin(elapsed * 0.65) * 0.16 + s * 1.8;

        glassMesh.rotation.y = -elapsed * 0.1 + s * 1.1;
        glassMesh.position.y = -2.4 + Math.cos(elapsed * 0.55) * 0.18 + s * 2.4;

        // Emphasize currently selected craft plate inside the 3D gallery arc
        plates.forEach((holder, i) => {
          const isFocus = i === craftIndexRef.current;
          const baseZ = Math.cos((i - 2) * 0.48) * 2.2 - 2.2;
          const goalZ = isFocus ? baseZ + 1.35 : baseZ - 0.35;
          holder.position.z += (goalZ - holder.position.z) * 0.06;
          holder.position.y += Math.sin(elapsed * 0.7 + i) * 0.0018;
        });
      }

      // Gently reveal the gallery arc during middle story chapters
      const arcOpacityTarget = s > 0.12 && s < 0.85 ? 0.5 : 0.22;
      plates.forEach((holder) => {
        const plane = holder.children[1] as THREE.Mesh;
        const mat = plane.material as THREE.MeshBasicMaterial;
        mat.opacity += (arcOpacityTarget - mat.opacity) * 0.04;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return null;
  }

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none opacity-85"
      aria-hidden="true"
    />
  );
}
