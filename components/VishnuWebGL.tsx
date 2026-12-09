"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * REAL-TIME 3D WEBGL COSMIC VISHNU UNIVERSE
 * Renders a 3D multi-ringed Sudarshana Chakra with 24 sculpted golden blades,
 * a Neelamegha sapphire core, and 2,200 swirling cosmic nebula particles
 * driven by pointer parallax and scroll depth.
 */
export default function VishnuWebGL() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 120);
    camera.position.set(0, 0, 14);

    // Master Chakra Group
    const chakraGroup = new THREE.Group();
    chakraGroup.position.set(0, 0, -2);
    scene.add(chakraGroup);

    const goldMat = new THREE.MeshBasicMaterial({
      color: 0xe5b94c,
      transparent: true,
      opacity: 0.72,
    });
    const cyanMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.48,
    });
    const crimsonMat = new THREE.MeshBasicMaterial({
      color: 0xe11d48,
      transparent: true,
      opacity: 0.55,
    });

    // Concentric 3D Rings
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.055, 16, 120),
      goldMat
    );
    const midRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.3, 0.04, 16, 100),
      cyanMat
    );
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.1, 0.045, 16, 80),
      goldMat
    );
    const tiltedGyro = new THREE.Mesh(
      new THREE.TorusGeometry(3.85, 0.025, 12, 96),
      cyanMat
    );
    tiltedGyro.rotation.x = Math.PI / 3;

    chakraGroup.add(outerRing, midRing, innerRing, tiltedGyro);

    // 24 Sculpted 3D Golden Sudarshana Blades
    const bladesGroup = new THREE.Group();
    const bladeGeo = new THREE.ConeGeometry(0.16, 0.75, 4);
    for (let i = 0; i < 24; i++) {
      const angle = (i / 24) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeo, goldMat);
      const radius = 4.82;
      blade.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      blade.rotation.z = angle - Math.PI / 2;
      bladesGroup.add(blade);
    }
    chakraGroup.add(bladesGroup);

    // Sacred Geometric Core
    const coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 1),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.5,
      })
    );
    const innerHub = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.52, 0),
      crimsonMat
    );
    chakraGroup.add(coreWire, innerHub);

    // 2,200 Swirling Cosmic Vortex Particles (Kshira Sagara)
    const particleCount = 2200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cGold = new THREE.Color(0xe5b94c);
    const cCyan = new THREE.Color(0x38bdf8);
    const cIvory = new THREE.Color(0xf8f5ee);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const r = 2 + Math.random() * 24;
      const theta = r * 0.65 + Math.random() * Math.PI * 2;
      const ySpread = (Math.random() - 0.5) * 14;

      positions[i3] = Math.cos(theta) * r;
      positions[i3 + 1] = ySpread;
      positions[i3 + 2] = Math.sin(theta) * r - 8;

      const pick = Math.random();
      const col = pick < 0.45 ? cGold : pick < 0.8 ? cCyan : cIvory;
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const starfield = new THREE.Points(particleGeo, particleMat);
    scene.add(starfield);

    // Pointer & Scroll state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth camera parallax + scroll fly-through
      const targetCamX = targetMouseX * 1.1;
      const targetCamY = -targetMouseY * 0.8;
      const targetCamZ = 14 - scrollProgress * 6.5;

      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;
      camera.lookAt(0, 0, -2);

      // Chakra cosmic rotation
      bladesGroup.rotation.z = t * 0.16 + scrollProgress * Math.PI * 2;
      outerRing.rotation.z = -t * 0.08;
      midRing.rotation.x = Math.sin(t * 0.3) * 0.35;
      midRing.rotation.y = t * 0.22;
      tiltedGyro.rotation.y = -t * 0.25;
      coreWire.rotation.x = t * 0.3;
      coreWire.rotation.y = t * 0.4;
      innerHub.rotation.z = -t * 0.5;

      chakraGroup.rotation.x = targetMouseY * 0.18;
      chakraGroup.rotation.y = targetMouseX * 0.22;

      starfield.rotation.y = t * 0.03 + scrollProgress * 0.8;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
