"use client";

import type { CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { getImageProps } from "next/image";
import homeImg from "@public/bg_home.png";
import mobileImg from "@public/bg_home_mobile.png";
import Chairs from "@/components/Chairs";
import { chairs, mobileChairs } from "@/data/chairs";
import ArcBubbleCarousel from "@/components/Bulles";
import { Link } from "@/i18n/navigation";
import ContactCTA from "./ContactCTA";
import SectionDivider from "./SectionDivider";

const portraitMedia = "(max-width: 63.999rem) and (orientation: portrait), (hover: none) and (orientation: portrait)";
const landscapeRatio = homeImg.height / homeImg.width;
const firstHotspot = Math.min(...chairs.map((chair) => chair.y));
const lastHotspot = Math.max(...chairs.map((chair) => chair.y + chair.height));

// La photo est centrée verticalement. Le recadrage doit conserver toutes
// les zones cliquables, y compris celle située au bas de la table.
const visibleHalf = Math.max(50 - firstHotspot, lastHotspot - 50);
const sceneStyle = {
  containerType: "inline-size",
  "--landscape-ratio": `${homeImg.width} / ${homeImg.height}`,
  "--landscape-height": `${100 * landscapeRatio}cqw`,
  "--landscape-focus": `${((firstHotspot + lastHotspot) / 2) * landscapeRatio}cqw`,
  "--landscape-min-height": `calc(${(lastHotspot - firstHotspot) * landscapeRatio}cqw + 2.75rem)`,
  "--minimum-scene-height": `${visibleHalf * 2 * landscapeRatio}cqw`,
  "--portrait-ratio": `${mobileImg.width} / ${mobileImg.height}`,
  "--portrait-width-ratio": mobileImg.width / mobileImg.height,
} as CSSProperties;

const { props: landscapeImage } = getImageProps({
  src: homeImg,
  alt: "",
  fill: true,
  sizes: "100vw",
  loading: "eager",
  fetchPriority: "high",
  draggable: false,
});
const { props: portraitImage } = getImageProps({
  src: mobileImg,
  alt: "",
  fill: true,
  sizes: "(max-aspect-ratio: 1/2) 50svh, 100vw",
});

export default function HomeExperience({ locale }: { locale: string }) {
  const t = useTranslations("Home.Hero");

  return (
    <div className="relative">
      <section className="relative w-full bg-white pt-20 lg:pt-0" style={sceneStyle}>
        <div className="home-hero-scene relative w-full overflow-hidden">
          <div className="home-hero-plane absolute">
            <picture className="absolute inset-0">
              <source
                media={portraitMedia}
                srcSet={portraitImage.srcSet}
                sizes={portraitImage.sizes}
              />
              <img {...landscapeImage} />
            </picture>
            <div className="home-hero-landscape-points">
              <Chairs locale={locale} />
            </div>
            <div className="home-hero-portrait-points">
              <Chairs locale={locale} hotspots={mobileChairs} />
            </div>
          </div>
        </div>
        <div className="home-hero-touch-actions flex flex-col items-center gap-3 px-5 py-5 text-center">
          <p className="text-sm leading-relaxed text-stone-600">{t("HotspotsHint")}</p>
          <Link
            href="/domains"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#a98c58]/50 px-5 py-2 text-sm font-medium text-[#6f5b37]"
          >
            {t("AllDomains")}
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </section>

      <section className="relative w-full overflow-hidden bg-linear-to-b from-stone-100 via-white to-stone-100">
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 h-200 w-140 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(169,140,88,0.35) 0%, rgba(169,140,88,0) 70%)",
          }}
        />

        <div className="relative pt-14 md:pt-36">
          <div className="mx-auto max-w-2xl px-6 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a98c58]">
              {t("Eyebrow")}
            </span>
            <h2 className="mt-4 text-3xl font-light tracking-tight text-stone-900 md:text-5xl">
              {t("TitleLine1")}
              <br className="hidden md:block" /> {t("TitleLine2")}
            </h2>
          </div>

          <div className="relative mt-4">
            <ArcBubbleCarousel />
          </div>
        </div>

        <SectionDivider />

        <div className="relative pb-20 md:pb-36">
          <ContactCTA variant="light" withBackground={false} />
        </div>
      </section>
      
    </div>
  );
}
