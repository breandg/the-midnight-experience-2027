"use client";

import { useEffect, useRef } from "react";

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  trail: { x: number; y: number }[];
  twinkle: boolean;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vx: number;
  vy: number;
  color: string;
  trail: { x: number; y: number }[];
}

const GOLD_PALETTE = [
  "#F5D061",
  "#D4AF37",
  "#F8F5F0",
  "#E9C86B",
  "#FFDF85",
  "#C79F33"
];

interface FireworksCanvasProps {
  interactive: boolean;
  celebrating: boolean;
}

export default function FireworksCanvas({ interactive, celebrating }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const interactiveRef = useRef(interactive);
  const celebratingRef = useRef(celebrating);

  useEffect(() => {
    interactiveRef.current = interactive;
  }, [interactive]);

  useEffect(() => {
    celebratingRef.current = celebrating;
  }, [celebrating]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const dustCount = width < 640 ? 28 : 48;
    const dust: DustParticle[] = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.12 - Math.random() * 0.24,
      size: 0.7 + Math.random() * 1.5,
      alpha: 0.16 + Math.random() * 0.45,
      twinkleSpeed: 0.012 + Math.random() * 0.022,
      phase: Math.random() * Math.PI * 2
    }));

    const sparks: Spark[] = [];
    const rockets: Rocket[] = [];
    const maxSparks = width < 640 ? 220 : 380;

    const burstAt = (bx: number, by: number, scale = 1) => {
      const count = Math.floor((width < 640 ? 34 : 52) * scale);
      const baseColor = GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];

      for (let i = 0; i < count; i++) {
        if (sparks.length >= maxSparks) sparks.shift();
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = (1.1 + Math.random() * 3.1) * scale;
        const useAccent = Math.random() > 0.45;
        sparks.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.01,
          size: 1.1 + Math.random() * 1.7,
          color: useAccent ? GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)] : baseColor,
          trail: [],
          twinkle: Math.random() > 0.55
        });
      }

      // Soft inner ivory core ring
      const coreCount = Math.floor(count * 0.35);
      for (let i = 0; i < coreCount; i++) {
        if (sparks.length >= maxSparks) sparks.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.35 + Math.random() * 1.45) * scale;
        sparks.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.018 + Math.random() * 0.014,
          size: 0.9 + Math.random() * 1.1,
          color: "#F8F5F0",
          trail: [],
          twinkle: true
        });
      }
    };

    const launchRocket = (targetX: number, targetY: number) => {
      const startX = targetX + (Math.random() - 0.5) * 70;
      const startY = height + 10;
      const travelTime = 34 + Math.random() * 14;
      rockets.push({
        x: startX,
        y: startY,
        targetY: Math.max(height * 0.1, Math.min(height * 0.72, targetY)),
        vx: (targetX - startX) / travelTime,
        vy: (targetY - startY) / travelTime,
        color: "#F5D061",
        trail: []
      });
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!interactiveRef.current || prefersReduced) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        target.closest("button, a, input, textarea, label, [role='dialog'], [data-no-firework]")
      ) {
        return;
      }
      // Immediate crisp burst near tap point for instant mobile gratification
      if (event.clientY < height * 0.8) {
        burstAt(event.clientX, event.clientY, width < 640 ? 0.92 : 1.05);
      } else {
        launchRocket(event.clientX, height * (0.28 + Math.random() * 0.25));
      }
    };

    const onCustomFirework = (event: Event) => {
      if (prefersReduced) return;
      const detail = (event as CustomEvent<{ xRatio?: number; yRatio?: number; count?: number }>)
        .detail;
      const count = detail?.count ?? 1;
      for (let i = 0; i < count; i++) {
        window.setTimeout(() => {
          const rx =
            detail?.xRatio !== undefined && count === 1
              ? detail.xRatio * width
              : width * (0.18 + Math.random() * 0.64);
          const ry =
            detail?.yRatio !== undefined && count === 1
              ? detail.yRatio * height
              : height * (0.18 + Math.random() * 0.36);
          burstAt(rx, ry, width < 640 ? 0.95 : 1.15);
        }, i * 380);
      }
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("midnight:firework", onCustomFirework);

    // Gentle celebratory ambient bursts when Welcome 2027 is active
    let ambientTimer: number | null = null;
    if (!prefersReduced) {
      ambientTimer = window.setInterval(() => {
        if (!celebratingRef.current || !interactiveRef.current || document.hidden) return;
        const tx = width * (0.15 + Math.random() * 0.7);
        const ty = height * (0.16 + Math.random() * 0.32);
        launchRocket(tx, ty);
      }, 2800);
    }

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Ambient drifting gold stardust
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx;
        d.y += d.vy;
        d.phase += d.twinkleSpeed;

        if (d.y < -6) {
          d.y = height + 6;
          d.x = Math.random() * width;
        }
        if (d.x < -6) d.x = width + 6;
        if (d.x > width + 6) d.x = -6;

        const twinkleAlpha = d.alpha * (0.55 + 0.45 * Math.sin(d.phase));
        ctx.beginPath();
        ctx.fillStyle = `rgba(245, 208, 97, ${twinkleAlpha.toFixed(3)})`;
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        // Update & draw ascending rockets
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 10) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy *= 0.992;

          for (let t = 0; t < r.trail.length; t++) {
            const p = r.trail[t];
            const ratio = (t + 1) / r.trail.length;
            ctx.beginPath();
            ctx.fillStyle = `rgba(245, 208, 97, ${(ratio * 0.45).toFixed(3)})`;
            ctx.arc(p.x, p.y, 1.1 * ratio + 0.4, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.fillStyle = "#F8F5F0";
          ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= -0.8) {
            burstAt(r.x, r.y, width < 640 ? 0.9 : 1.08);
            rockets.splice(i, 1);
          }
        }

        // Update & draw golden burst sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.trail.push({ x: s.x, y: s.y });
          if (s.trail.length > 5) s.trail.shift();

          s.vx *= 0.968;
          s.vy *= 0.968;
          s.vy += 0.045; // Graceful willow gravity
          s.x += s.vx;
          s.y += s.vy;
          s.alpha -= s.decay;

          if (s.alpha <= 0.02) {
            sparks.splice(i, 1);
            continue;
          }

          const flick = s.twinkle && Math.random() > 0.72 ? 0.45 : 1;
          const a = s.alpha * flick;

          if (s.trail.length > 1) {
            ctx.beginPath();
            ctx.moveTo(s.trail[0].x, s.trail[0].y);
            for (let t = 1; t < s.trail.length; t++) {
              ctx.lineTo(s.trail[t].x, s.trail[t].y);
            }
            ctx.strokeStyle = s.color;
            ctx.globalAlpha = a * 0.42;
            ctx.lineWidth = s.size * 0.8;
            ctx.stroke();
          }

          ctx.globalAlpha = a;
          ctx.beginPath();
          ctx.fillStyle = s.color;
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (ambientTimer !== null) window.clearInterval(ambientTimer);
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("midnight:firework", onCustomFirework);
    };
  }, []);

  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
}
