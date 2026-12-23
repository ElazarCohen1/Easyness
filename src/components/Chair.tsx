"use client";

import type { Hotspot } from "@/types/hotspot";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { useTranslations } from "next-intl";
import HotspotPanel from "./HotspotPanel";

export type HotspotMode = "mouse" | "touch" | "keyboard";

function Chair({
  chair,
  locale,
  openMode,
  onOpen,
  onClose,
}: {
  chair: Hotspot;
  locale: string;
  openMode: HotspotMode | null;
  onOpen: (mode: HotspotMode) => void;
  onClose: () => void;
}) {
  const t = useTranslations("Domains");
  const tHero = useTranslations("Home.Hero");
  const label = t(chair.labelKey);
  const href = `/${locale}${chair.href}`;
  const pointRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isOpen = openMode !== null;

  const centerX = chair.x + chair.width / 2;
  const centerY = chair.y + chair.height / 2;

  function cancelClose() {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  useEffect(() => cancelClose, []);

  function openOnHover(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    if (openMode !== "touch") onOpen("mouse");
  }

  function closeOnLeave(event: PointerEvent) {
    if (event.pointerType !== "mouse" || openMode !== "mouse") return;
    cancelClose();
    closeTimer.current = setTimeout(onClose, 250);
  }

  function handlePointClick(event: MouseEvent<HTMLAnchorElement>) {
    const isTouch = pointerType.current === "touch" ||
      pointerType.current === "pen" ||
      (event.detail > 0 && pointerType.current === null && window.matchMedia("(hover: none)").matches);
    pointerType.current = null;

    if (isTouch && openMode !== "touch") {
      event.preventDefault();
      cancelClose();
      onOpen("touch");
    }
  }

  return (
    <>
      <div
        data-hotspot-id={chair.id}
        className={`absolute -translate-x-1/2 -translate-y-1/2 [--hotspot-target:3.25rem] lg:pointer-fine:[--hotspot-target:2.75rem] ${isOpen ? "z-20" : "z-10"}`}
        style={{
          left: `clamp(calc(var(--hotspot-target) / 2), ${centerX}%, calc(100% - var(--hotspot-target) / 2))`,
          top: `clamp(calc(var(--hotspot-target) / 2), ${centerY}%, calc(100% - var(--hotspot-target) / 2))`,
          width: `max(var(--hotspot-target), ${chair.width}%)`,
          height: `max(var(--hotspot-target), ${chair.height}%)`,
        }}
      >
        <Link
          href={href}
          className="absolute inset-0 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9b48a]"
          aria-label={label}
          aria-expanded={isOpen}
          aria-controls={isOpen ? `hotspot-panel-${chair.id}` : undefined}
          onPointerEnter={openOnHover}
          onPointerLeave={closeOnLeave}
          onPointerDown={(event) => {
            pointerType.current = event.pointerType;
          }}
          onPointerCancel={() => {
            pointerType.current = null;
          }}
          onClick={handlePointClick}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) {
              cancelClose();
              onOpen("keyboard");
            }
          }}
          onBlur={(event) => {
            if (openMode === "keyboard" &&
                !(event.relatedTarget instanceof Element &&
                  event.relatedTarget.closest(`[data-hotspot-panel="${chair.id}"]`))) {
              onClose();
            }
          }}
        >
          <div className="pointer-events-none relative flex items-center justify-center">
            {/* Anneau pointillé qui tourne doucement */}
            <motion.div
              className="absolute size-[clamp(3.25rem,13.4cqw,4.75rem)] rounded-full border border-dashed border-[#f3e6c8]/70 lg:pointer-fine:size-[clamp(2rem,8cqw,5rem)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            />

            {/* Pulse / onde de respiration */}
            <motion.span
              className="absolute size-[clamp(1.875rem,8.5cqw,3rem)] rounded-full bg-[#c9b48a]/20 lg:pointer-fine:size-[clamp(1.25rem,5.5cqw,3.5rem)]"
              animate={{ scale: [1, 1.8, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Point central — dégradé champagne/brass */}
            <motion.div
              ref={pointRef}
              className="relative size-[clamp(1.625rem,6.8cqw,2.25rem)] rounded-full bg-linear-to-br from-[#f3e6c8] via-[#d9c290] to-[#a98c58] ring-1 ring-white/70 shadow-[0_0_16px_rgba(201,180,138,0.55)] lg:pointer-fine:size-[clamp(0.875rem,3.8cqw,2rem)]"
              animate={{ scale: isOpen ? 1.3 : 1 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
            />
          </div>
        </Link>
      </div>
      {isOpen && pointRef.current && (
        <HotspotPanel
          id={chair.id}
          href={href}
          anchor={pointRef.current}
          title={label}
          description={tHero("HotspotDescription")}
          discoverLabel={t("DiscoverLabel")}
          onPointerEnter={cancelClose}
          onPointerLeave={closeOnLeave}
        />
      )}
    </>
  );
}

export default Chair;
