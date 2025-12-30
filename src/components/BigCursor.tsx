import React, { useEffect, useRef, useState } from "react";

type BigCursorProps = {
  selector?: string;
};

/**
 * A Figma-style cursor follower that only activates while hovering elements
 * matching `selector` (defaults to `[data-big-cursor="true"]`).
 *
 * - Disabled on touch/coarse pointers
 * - Disabled when prefers-reduced-motion is enabled
 */
export default function BigCursor({ selector = '[data-big-cursor="true"]' }: BigCursorProps) {
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [label, setLabel] = useState<string | null>(null);

  const currentContainerRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const isCoarsePointer = window.matchMedia?.("(pointer: coarse)")?.matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const setActiveState = (next: boolean) => {
      setActive(next);
      document.documentElement.classList.toggle("big-cursor-active", next);
    };

    const onPointerMove = (e: PointerEvent) => {
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current != null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        setPos(lastPosRef.current);
      });
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const container = target.closest(selector) as HTMLElement | null;
      if (!container) return;
      if (currentContainerRef.current === container) return;

      currentContainerRef.current = container;
      setLabel(container.getAttribute("data-big-cursor-label"));
      setActiveState(true);
    };

    const onPointerOut = (e: PointerEvent) => {
      const current = currentContainerRef.current;
      if (!current) return;
      const related = e.relatedTarget as Node | null;
      // Still within the container: ignore
      if (related && current.contains(related)) return;

      currentContainerRef.current = null;
      setActiveState(false);
      setPressed(false);
      setLabel(null);
    };

    const onPointerDown = () => {
      if (!currentContainerRef.current) return;
      setPressed(true);
    };

    const onPointerUp = () => setPressed(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("pointerout", onPointerOut, true);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      if (rafRef.current != null) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("pointerout", onPointerOut, true);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.classList.remove("big-cursor-active");
    };
  }, [selector]);

  const size = pressed ? 42 : 52;
  const ringOpacity = active ? 1 : 0;

  return (
    <div
      aria-hidden
      className="fixed left-0 top-0 z-[9999] pointer-events-none transition-opacity duration-150"
      style={{
        opacity: ringOpacity,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
      }}
    >
      <div
        className="rounded-full border border-white/70 bg-white/5 backdrop-blur-sm shadow-[0_12px_40px_rgba(0,0,0,0.25)] transition-all duration-150"
        style={{ width: size, height: size }}
      />
      <div
        className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90"
        style={{ opacity: pressed ? 0.6 : 0.9 }}
      />

      {label && (
        <div className="absolute left-[60px] top-1/2 -translate-y-1/2 whitespace-nowrap">
          <div className="rounded-full border border-white/15 bg-bg-navy/70 px-3 py-1 text-[11px] font-medium tracking-wide text-ink backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
            {label}
          </div>
        </div>
      )}
    </div>
  );
}


