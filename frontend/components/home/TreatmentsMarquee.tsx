import { MAIN_TREATMENTS } from "@/lib/constants";

/** Cinta decorativa con los nombres de los tratamientos en movimiento. */
export function TreatmentsMarquee() {
  const names = MAIN_TREATMENTS.map((t) => t.name);
  const row = (
    <div className="flex shrink-0 items-center animate-marquee">
      {names.map((n) => (
        <span key={n} className="flex items-center">
          <span className="px-8 text-3xl md:text-5xl font-bold tracking-tight text-white/20">{n}</span>
          <span className="h-2 w-2 rounded-full bg-white/30" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="bg-neutral-950 text-white overflow-hidden pt-8 pb-20 md:pt-10 md:pb-24 select-none" aria-hidden="true">
      <div className="flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
