"use client";

import { useEffect, useRef } from "react";
import { usePageInView, useReducedMotion } from "motion/react";
import { useTheme } from "@/components/theme/theme-provider";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
};

/**
 * Ambient neural-coordinate drafting canvas for the Hero stage.
 * Adapts smoothly to Light/Dark mode, pauses when tab is hidden,
 * and renders a single calm static frame under prefers-reduced-motion.
 */
export function HeroAmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const pageInView = usePageInView();
  const { theme, mounted } = useTheme();
  const activeTheme = mounted ? theme : "light";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = activeTheme === "dark";
    const nodeColor = isDark ? "rgba(243, 241, 235, 0.24)" : "rgba(20, 20, 18, 0.16)";
    const lineRgb = isDark ? "243, 241, 235" : "20, 20, 18";
    const accentGlow = isDark ? "rgba(221, 242, 71, 0.52)" : "rgba(162, 180, 14, 0.45)";

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999 };

    // Deterministic seeded PRNG so dot layout never jumps erratically
    let seed = 3692026;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const nodes: NodePoint[] = [];

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes.length = 0;
      const count = width < 640 ? 22 : width < 1024 ? 36 : 48;
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: rand() * width,
          y: rand() * height,
          vx: (rand() - 0.5) * 0.22,
          vy: (rand() - 0.5) * 0.18,
          radius: 1.2 + rand() * 1.4,
        });
      }
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric radial wash behind the focal right side
      const grad = ctx.createRadialGradient(
        width * 0.78,
        height * 0.42,
        24,
        width * 0.78,
        height * 0.42,
        Math.max(width, height) * 0.52,
      );
      if (isDark) {
        grad.addColorStop(0, "rgba(221, 242, 71, 0.055)");
        grad.addColorStop(0.55, "rgba(221, 242, 71, 0.015)");
        grad.addColorStop(1, "rgba(10, 11, 13, 0)");
      } else {
        grad.addColorStop(0, "rgba(207, 227, 56, 0.09)");
        grad.addColorStop(0.6, "rgba(207, 227, 56, 0.02)");
        grad.addColorStop(1, "rgba(229, 223, 211, 0)");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const n of nodes) {
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      const maxDist = width < 640 ? 115 : 148;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (isDark ? 0.12 : 0.085);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Cursor proximity line highlight (desktop mouse)
        const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (pd < 150) {
          ctx.strokeStyle = accentGlow;
          ctx.lineWidth = 0.9;
          ctx.globalAlpha = (1 - pd / 150) * 0.45;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.fillStyle = pd < 110 ? accentGlow : nodeColor;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    setup();
    drawFrame(false);

    window.addEventListener("resize", setup);
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    if (!prefersReduced && pageInView) {
      const tick = () => {
        drawFrame(true);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setup);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [activeTheme, prefersReduced, pageInView]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
