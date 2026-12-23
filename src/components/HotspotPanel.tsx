"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion } from "framer-motion";

type Placement = "above" | "below" | "left" | "right";

const MARGIN = 12;
const GAP = 24;
const PANEL_WIDTH = 256;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, max));

type PanelPosition = {
  left: number;
  top: number;
  width: number;
  maxHeight: number;
  placement: Placement;
  arrow: number;
};

const arrowClasses: Record<Placement, string> = {
  above: "top-full border-b border-r",
  below: "top-0 border-t border-l",
  left: "left-full border-t border-r",
  right: "left-0 border-b border-l",
};

export default function HotspotPanel({
  id,
  href,
  anchor,
  title,
  description,
  discoverLabel,
  onPointerEnter,
  onPointerLeave,
}: {
  id: string;
  href: string;
  anchor: HTMLElement;
  title: string;
  description: string;
  discoverLabel: string;
  onPointerEnter: () => void;
  onPointerLeave: (event: PointerEvent) => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<PanelPosition | null>(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const viewport = window.visualViewport;
    const leftBound = (viewport?.offsetLeft ?? 0) + MARGIN;
    const topBound = (viewport?.offsetTop ?? 0) + MARGIN;
    const rightBound = leftBound + (viewport?.width ?? window.innerWidth) - MARGIN * 2;
    const bottomBound = topBound + (viewport?.height ?? window.innerHeight) - MARGIN * 2;

    const width = Math.min(PANEL_WIDTH, rightBound - leftBound);
    panel.style.width = `${width}px`;
    const height = panel.offsetHeight;
    const point = anchor.getBoundingClientRect();
    const x = (point.left + point.right) / 2;
    const y = (point.top + point.bottom) / 2;

    const space = {
      above: point.top - GAP - topBound,
      below: bottomBound - point.bottom - GAP,
      left: point.left - GAP - leftBound,
      right: rightBound - point.right - GAP,
    };

    let placement: Placement;
    if (space.above >= height) placement = "above";
    else if (space.below >= height) placement = "below";
    else if (space.right >= width) placement = "right";
    else if (space.left >= width) placement = "left";
    else placement = space.above >= space.below ? "above" : "below";

    const isVertical = placement === "above" || placement === "below";
    const maxHeight = Math.max(0, isVertical ? space[placement] : bottomBound - topBound);
    const visibleHeight = Math.min(height, maxHeight);
    const left = isVertical
      ? clamp(x - width / 2, leftBound, rightBound - width)
      : placement === "right" ? point.right + GAP : point.left - GAP - width;
    const top = isVertical
      ? placement === "above" ? point.top - GAP - visibleHeight : point.bottom + GAP
      : clamp(y - visibleHeight / 2, topBound, bottomBound - visibleHeight);
    const arrow = isVertical
      ? clamp(x - left, 16, width - 16)
      : clamp(y - top, 16, visibleHeight - 16);

    setPosition({ left, top, width, maxHeight, placement, arrow });
  }, [anchor]);

  const vertical = position?.placement === "above" || position?.placement === "below";

  return createPortal(
    <motion.div
      ref={panelRef}
      id={`hotspot-panel-${id}`}
      data-hotspot-panel={id}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className="fixed z-60"
      style={{
        left: position?.left ?? 0,
        top: position?.top ?? 0,
        width: position?.width ?? PANEL_WIDTH,
        visibility: position ? "visible" : "hidden",
      }}
    >
      <Link
        href={href}
        onFocus={onPointerEnter}
        className="block overflow-y-auto rounded-2xl border border-[#c9b48a]/25 bg-stone-950/95 p-5 text-left shadow-2xl shadow-black/50 backdrop-blur-md focus-visible:outline-2 focus-visible:outline-[#c9b48a]"
        style={{ maxHeight: position?.maxHeight }}
      >
        <div className="mb-3 h-px w-10 bg-linear-to-r from-[#c9b48a] to-transparent" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-[#e8d9b5]">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-stone-300">
          {description}
        </p>
        <div className="mt-3 flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-[#c9b48a]">
          <span>{discoverLabel}</span>
          <span aria-hidden>→</span>
        </div>
      </Link>
      {position && (
        <div
          aria-hidden
          className={`pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 border-[#c9b48a]/25 bg-stone-950/95 ${arrowClasses[position.placement]}`}
          style={vertical ? { left: position.arrow } : { top: position.arrow }}
        />
      )}
    </motion.div>,
    document.body
  );
}
