"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

interface AsciiFooterWordmarkProps {
  text?: string;
}

export function AsciiFooterWordmark({
  text = "kabirsaini",
}: AsciiFooterWordmarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isDark = resolvedTheme !== "light";
    const inkColor = isDark ? "#f0f0f3" : "#18181b";
    const accentColor = isDark ? "#c4b5fd" : "#6d28d9";
    const accentSolid = isDark ? "#c4b5fd" : "#6d28d9";

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cell = 4;
    let cols = 0;
    let rows = 0;
    let textMask = new Uint8Array(0);

    // Spotlight state (tracks mouse or drifts gently when idle)
    const pointer = {
      active: false,
      targetX: 0.5,
      targetY: 0.5,
      x: 0.5,
      y: 0.5,
    };

    let isVisible = true;
    let rafId = 0;

    const buildMask = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(120, Math.min(240, Math.floor(width * 0.22)));
      dpr = Math.min(2, window.devicePixelRatio || 1);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cell = width < 520 ? 3 : 4;
      cols = Math.ceil(width / cell);
      rows = Math.ceil(height / cell);

      // Rasterize bold lowercase wordmark onto offscreen canvas
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.clearRect(0, 0, cols, rows);

      // Fit text cleanly to ~92% of grid width
      let fontSize = Math.floor(rows * 0.78);
      octx.font = `800 ${fontSize}px Inter, system-ui, -apple-system, sans-serif`;
      const measured = octx.measureText(text).width;
      if (measured > cols * 0.92) {
        fontSize = Math.floor(fontSize * ((cols * 0.92) / measured));
        octx.font = `800 ${fontSize}px Inter, system-ui, -apple-system, sans-serif`;
      }

      octx.fillStyle = "#ffffff";
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillText(text, cols / 2, rows / 2 + fontSize * 0.04);

      const img = octx.getImageData(0, 0, cols, rows).data;
      textMask = new Uint8Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        textMask[i] = img[i * 4 + 3] > 95 ? 1 : 0;
      }
    };

    buildMask();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.active = true;
      pointer.targetX = (e.clientX - rect.left) / rect.width;
      pointer.targetY = (e.clientY - rect.top) / rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(() => buildMask());
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible || cols === 0 || rows === 0) return;

      const t = now * 0.001;

      // Idle smooth drift across the wordmark; tracks mouse on hover
      if (!pointer.active) {
        pointer.targetX = 0.5 + Math.sin(t * 0.45) * 0.24;
        pointer.targetY = 0.5 + Math.cos(t * 0.65) * 0.08;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      const cx = pointer.x * cols;
      const cy = pointer.y * rows;
      const outerRadius = Math.max(rows * 0.44, cols * 0.11);
      const innerRadius = outerRadius * 0.48;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const dotSize = Math.max(1.5, cell - 1);

      for (let gy = 0; gy < rows; gy++) {
        const bayerRow = BAYER_4X4[gy & 3];
        const rowOffset = gy * cols;
        const dy = gy - cy;

        for (let gx = 0; gx < cols; gx++) {
          const threshold = (bayerRow[gx & 3] + 0.5) / 16;
          const dx = gx - cx;
          const dist = Math.hypot(dx, dy);
          const inText = textMask[rowOffset + gx] === 1;

          if (inText) {
            // Ordered Bayer gradient from dense left to stippled right + subtle shimmer
            const xNorm = gx / cols;
            const wave = Math.sin(xNorm * 8 - t * 1.4) * 0.07;
            const baseDensity = 0.96 - xNorm * 0.44 + wave;

            if (dist < outerRadius) {
              const focus = 1 - dist / outerRadius;
              // Solidify and tint letters inside the ripple core
              if (dist < innerRadius || focus + 0.45 > threshold) {
                ctx.fillStyle = dist < innerRadius * 0.9 ? accentSolid : accentColor;
                ctx.fillRect(gx * cell, gy * cell, dotSize, dotSize);
                continue;
              }
            }

            if (baseDensity > threshold) {
              ctx.fillStyle = inkColor;
              ctx.fillRect(gx * cell, gy * cell, dotSize, dotSize);
            }
          } else if (dist < outerRadius) {
            // Concentric dithered halftone halo behind the letters (Kalaris Labs style)
            const falloff = 1 - dist / outerRadius;
            const ring = 0.5 + 0.5 * Math.sin(dist * 0.85 - t * 2.6);
            const haloDensity = falloff * (0.28 + ring * 0.52);

            if (haloDensity > threshold) {
              ctx.fillStyle = accentColor;
              ctx.fillRect(gx * cell, gy * cell, dotSize, dotSize);
            }
          }
        }
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [resolvedTheme, text]);

  return (
    <div
      ref={containerRef}
      className="mt-10 w-full select-none overflow-hidden"
      aria-label={text}
    >
      <canvas ref={canvasRef} className="block w-full cursor-crosshair" />
    </div>
  );
}
