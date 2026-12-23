import { chairs } from "@/data/chairs";
import type { Hotspot } from "@/types/hotspot";
import Chair from "./Chair";

function Chairs({ locale, hotspots = chairs }: { locale: string; hotspots?: Hotspot[] }) {
  return (
    <>
      {hotspots.map((chair) => (
        <Chair
          key={chair.id}
          chair={chair}
          locale={locale}
        />
      ))}
    </>
  );
}

export default Chairs;
