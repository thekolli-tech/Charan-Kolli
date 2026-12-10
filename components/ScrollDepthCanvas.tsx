"use client";

import React, { useEffect, useRef } from "react";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  pz: number;
  hue: "blue" | "indigo" | "white";
}

/**
 * 60FPS HTML5 CANVAS 3D DEPTH ENGINE
 * - 140 3D particles (x, y, z) with perspective projection (520 / z),
 *   scroll-driven fly-through (forward & rewind), velocity streaks, cursor
 *   parallax, and proximity constellation lines.
 * - 3D-projected morphing torus-helix lattice (650 / (650 + z3d)) that twists
 *   and shifts with scroll progress and pointer movement.
 */
export default function ScrollDepthCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const PARTICLE_COUNT = 180;
    const MAX_Z = 1600;
    const particles: Particle3D[] = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const z = Math.random() * MAX_Z + 80;
      return {
        x: (Math.random() - 0.5) * width * 1.8,
        y: (Math.random() - 0.5) * height * 1.8,
        z,
        pz: z,
        hue: i % 5 === 0 ? "indigo" : i % 3 === 0 ? "white" : "blue",
      };
    });

    let targetProgress = 0;
    let smoothProgress = 0;
    let prevSmoothProgress = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    let isDark = document.documentElement.classList.contains("dark");
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    let rafId = 0;
    let time = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      time += 0.012;

      smoothProgress += (targetProgress - smoothProgress) * 0.08;
      const progressDelta = smoothProgress - prevSmoothProgress;
      prevSmoothProgress = smoothProgress;

      smoothMouseX += (mouseX - smoothMouseX) * 0.06;
      smoothMouseY += (mouseY - smoothMouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + smoothMouseX * 70;
      const cy = height * 0.5 + smoothMouseY * 50;
      const scrollVelocity = Math.abs(progressDelta);
      const zTravel = progressDelta * 5200 + 0.85;

      // 1. 3D Perspective Particle Fly-Through & Constellation Lines
      const projected: { sx: number; sy: number; scale: number; alpha: number }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.pz = p.z;
        p.z -= zTravel;

        if (p.z <= 40) {
          p.z = MAX_Z;
          p.pz = MAX_Z;
          p.x = (Math.random() - 0.5) * width * 1.8;
          p.y = (Math.random() - 0.5) * height * 1.8;
        } else if (p.z > MAX_Z) {
          p.z = 60;
          p.pz = 60;
        }

        const scale = 520 / p.z;
        const sx = cx + p.x * scale;
        const sy = cy + p.y * scale;

        const prevScale = 520 / Math.max(p.pz, 40);
        const psx = cx + p.x * prevScale;
        const psy = cy + p.y * prevScale;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) continue;

        const alpha = Math.min(1, (1 - p.z / MAX_Z) * 1.1);
        const radius = Math.max(0.9, scale * 1.9);

        const colorRgb = isDark
          ? p.hue === "indigo"
            ? "20, 184, 166"
            : p.hue === "white"
            ? "226, 232, 240"
            : "52, 211, 153"
          : p.hue === "indigo"
          ? "13, 148, 136"
          : p.hue === "white"
          ? "100, 116, 139"
          : "5, 150, 105";

        // Hyperspace warp streak proportional to scroll velocity
        if (scrollVelocity > 0.00025) {
          const streakScale = Math.min(3.2, 1 + scrollVelocity * 280);
          const tailX = cx + p.x * (scale / streakScale);
          const tailY = cy + p.y * (scale / streakScale);
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `rgba(${colorRgb}, ${Math.min(0.85, alpha * 0.75)})`;
          ctx.lineWidth = Math.max(1, radius * 0.9);
          ctx.stroke();
        } else if (Math.abs(progressDelta) > 0.0001) {
          ctx.beginPath();
          ctx.moveTo(psx, psy);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `rgba(${colorRgb}, ${alpha * 0.55})`;
          ctx.lineWidth = radius * 0.85;
          ctx.stroke();
        }

        // Glow halo for close particles
        if (scale > 1.2) {
          ctx.beginPath();
          ctx.arc(sx, sy, radius * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${colorRgb}, ${alpha * 0.14})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorRgb}, ${alpha * 0.95})`;
        ctx.fill();

        if (projected.length < 75) {
          projected.push({ sx, sy, scale, alpha });
        }
      }

      // Dynamic constellation lines connecting nearby projected nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 14400) {
            const lineAlpha = (1 - Math.sqrt(distSq) / 120) * 0.14;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.strokeStyle = isDark
              ? `rgba(52, 211, 153, ${lineAlpha})`
              : `rgba(5, 150, 105, ${lineAlpha * 1.25})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      // 2. Dual-Strand 3D-Projected Morphing Torus-Helix Lattice
      const latticeCount = 120;
      const twist = 3 + Math.floor(smoothProgress * 5);
      const majorR = Math.min(width, height) * (0.26 + smoothProgress * 0.1);
      const minorR = majorR * 0.36;
      const rotY = time * 0.55 + smoothProgress * Math.PI * 2.5 + smoothMouseX * 0.55;
      const rotX = 0.55 + smoothMouseY * 0.45;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      let prevPoint: { x: number; y: number; alpha: number } | null = null;
      const latticeCenterX = width * (0.72 - smoothProgress * 0.24);
      const latticeCenterY = height * 0.5;

      for (let i = 0; i <= latticeCount; i++) {
        const u = (i / latticeCount) * Math.PI * 2;
        const v = u * twist + time * 1.4;

        const lx = (majorR + minorR * Math.cos(v)) * Math.cos(u);
        const ly = (majorR + minorR * Math.cos(v)) * Math.sin(u);
        const lz = minorR * Math.sin(v);

        // Rotate in 3D space
        const x1 = lx * cosY - lz * sinY;
        const z1 = lx * sinY + lz * cosY;
        const y2 = ly * cosX - z1 * sinX;
        const z2 = ly * sinX + z1 * cosX;

        const pScale = 650 / (650 + z2);
        const px = latticeCenterX + x1 * pScale;
        const py = latticeCenterY + y2 * pScale;
        const nodeAlpha = Math.max(0.12, Math.min(0.65, pScale * 0.44));

        if (prevPoint) {
          ctx.beginPath();
          ctx.moveTo(prevPoint.x, prevPoint.y);
          ctx.lineTo(px, py);
          ctx.strokeStyle = isDark
            ? `rgba(20, 184, 166, ${nodeAlpha})`
            : `rgba(13, 148, 136, ${nodeAlpha * 1.15})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        if (i % 3 === 0) {
          ctx.beginPath();
          ctx.arc(px, py, Math.max(1.2, 2.5 * pScale), 0, Math.PI * 2);
          ctx.fillStyle = isDark
            ? `rgba(52, 211, 153, ${Math.min(0.9, nodeAlpha * 1.5)})`
            : `rgba(5, 150, 105, ${Math.min(0.85, nodeAlpha * 1.4)})`;
          ctx.fill();
        }

        prevPoint = { x: px, y: py, alpha: nodeAlpha };
      }

      // 3. Scroll-reactive warp ring pulse when scrolling
      if (scrollVelocity > 0.0004) {
        const ringRadius = Math.min(width, height) * (0.18 + ((time * 2) % 0.65));
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(52, 211, 153, ${Math.min(0.35, scrollVelocity * 45)})`
          : `rgba(5, 150, 105, ${Math.min(0.3, scrollVelocity * 40)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-100"
    />
  );
}
