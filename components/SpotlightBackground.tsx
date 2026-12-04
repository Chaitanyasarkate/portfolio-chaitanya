"use client";

import { useEffect, useRef } from "react";

/**
 * Renders a fixed ambient radial spotlight that smoothly tracks the user's cursor.
 */
export function SpotlightBackground() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let frameId: number | null = null;
    let latestX = window.innerWidth * 0.5;
    let latestY = window.innerHeight * 0.35;

    const applyPosition = () => {
      frameId = null;
      const el = overlayRef.current;
      if (!el) return;
      el.style.setProperty("--spotlight-x", `${latestX}px`);
      el.style.setProperty("--spotlight-y", `${latestY}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      latestX = event.clientX;
      latestY = event.clientY;
      if (frameId === null) {
        frameId = window.requestAnimationFrame(applyPosition);
      }
    };

    applyPosition();
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 bg-spotlight-radial transition duration-300"
    />
  );
}
