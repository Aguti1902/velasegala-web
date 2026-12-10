import { MAIN_TREATMENTS } from "@/lib/constants";

/** Cinta decorativa con los nombres de los tratamientos en movimiento. */
export function TreatmentsMarquee() {
  const names = MAIN_TREATMENTS.map((t) => t.name);
  const row = (
    <div className="flex shrink-0 items-center animate-marquee">
      {names.map((n) => (
        <span key={n} className="flex items-center">
          <span className="px-8 text-5xl md:text-7xl font-bold tracking-tight text-stroke">{n}</span>
          <span className="h-3 w-3 rounded-full bg-white/60" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="bg-neutral-950 text-white overflow-hidden py-10 md:py-14 select-none" aria-hidden="true">
      <div className="flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
