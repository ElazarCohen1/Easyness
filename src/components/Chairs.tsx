"use client";

import { useEffect, useState } from "react";
import { chairs } from "@/data/chairs";
import type { Hotspot } from "@/types/hotspot";
import Chair, { type HotspotMode } from "./Chair";

function Chairs({ locale, hotspots = chairs }: { locale: string; hotspots?: Hotspot[] }) {
  const [opened, setOpened] = useState<{ id: string; mode: HotspotMode } | null>(null);

  useEffect(() => {
    if (!opened) return;

    const close = () => setOpened(null);
    const closeOutside = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      const point = event.target.closest("[data-hotspot-id]");
      const panel = event.target.closest("[data-hotspot-panel]");
      if (point?.getAttribute("data-hotspot-id") === opened.id ||
          panel?.getAttribute("data-hotspot-panel") === opened.id) return;
      close();
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("pointerdown", closeOutside);
    if (opened.mode === "keyboard") document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close);
    window.visualViewport?.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close);
      window.visualViewport?.removeEventListener("resize", close);
    };
  }, [opened]);

  return (
    <>
      {hotspots.map((chair) => (
        <Chair
          key={chair.id}
          chair={chair}
          locale={locale}
          openMode={opened?.id === chair.id ? opened.mode : null}
          onOpen={(mode) => setOpened({ id: chair.id, mode })}
          onClose={() => setOpened((current) => current?.id === chair.id ? null : current)}
        />
      ))}
    </>
  );
}

export default Chairs;
