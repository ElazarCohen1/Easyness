"use client";

import { Hotspot } from "@/types/hotspot";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";

function Chair({
  chair,
  locale,
}: {
  chair: Hotspot;
  locale: string;
}) {
  const [hovered, setHovered] = useState(false);
  const t = useTranslations("Domains");
  const tHero = useTranslations("Home.Hero");
  const label = t(chair.labelKey);

  const centerX = chair.x + chair.width / 2;
  const centerY = chair.y + chair.height / 2;
  const panelAlignment = centerX < 12
    ? "-left-4"
    : centerX > 88
      ? "-right-4"
      : "left-1/2 -translate-x-1/2";
  const arrowAlignment = centerX < 12
    ? "left-4"
    : centerX > 88
      ? "right-4"
      : "left-1/2 -translate-x-1/2";

  return (
    <div
      data-hotspot-id={chair.id}
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${hovered ? "z-20" : "z-10"}`}
      style={{
        left: `clamp(1.375rem, ${centerX}%, calc(100% - 1.375rem))`,
        top: `clamp(1.375rem, ${centerY}%, calc(100% - 1.375rem))`,
        width: `max(2.75rem, ${chair.width}%)`,
        height: `max(2.75rem, ${chair.height}%)`,
      }}
    >
      {/* Zone cliquable pleine largeur */}
      <Link
        href={`/${locale}${chair.href}`}
        className="absolute inset-0 flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9b48a]"
        aria-label={label}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >

      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="relative flex items-center justify-center">
          {/* Anneau pointillé qui tourne doucement */}
          <motion.div
            className="absolute size-[clamp(2rem,8cqw,5rem)] rounded-full border border-dashed border-[#f3e6c8]/70"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />

          {/* Pulse / onde de respiration */}
          <motion.span
            className="absolute size-[clamp(1.25rem,5.5cqw,3.5rem)] rounded-full bg-[#c9b48a]/20"
            animate={{ scale: [1, 1.8, 1], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Point central — dégradé champagne/brass */}
          <motion.div
            className="relative size-[clamp(0.875rem,3.8cqw,2rem)] rounded-full bg-linear-to-br from-[#f3e6c8] via-[#d9c290] to-[#a98c58] ring-1 ring-white/70 shadow-[0_0_16px_rgba(201,180,138,0.55)]"
            animate={{ scale: hovered ? 1.3 : 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          />

          {/* Panel */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: 10, scale: 0.96, filter: "blur(6px)" }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className={`home-hero-tooltip absolute bottom-full mb-6 hidden w-64 rounded-2xl border border-[#c9b48a]/25 bg-stone-950/90 p-5 shadow-2xl shadow-black/50 backdrop-blur-md ${panelAlignment}`}
              >
                <div className="mb-3 h-px w-10 bg-linear-to-r from-[#c9b48a] to-transparent" />

                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#e8d9b5]">
                  {label}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {tHero("HotspotDescription")}
                </p>

                <div className="mt-3 flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-[#c9b48a]">
                  <span>{t("DiscoverLabel")}</span>
                  <span aria-hidden>→</span>
                </div>

                <div className={`absolute top-full h-3 w-3 -translate-y-1/2 rotate-45 border-b border-r border-[#c9b48a]/25 bg-stone-950/90 ${arrowAlignment}`} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      </Link>
    </div>
  );
}

export default Chair;
