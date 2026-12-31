import { HARDWARE_BENCH, TOOLKIT_GROUPS } from "@/lib/data";
import { SectionMotto } from "./section-motto";

export function HardwareSection() {
  return (
    <section
      id="hardware"
      className="flex min-h-screen flex-col justify-between border-b border-line/60 px-6 py-10 sm:px-14"
    >
      <div
        data-section-heading="hardware"
        className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors duration-300"
      >
        03 / Hardware
      </div>

      <div className="my-auto py-12">
        <div className="max-w-2xl">
          <h2
            data-section-heading="hardware"
            className="text-3xl font-bold tracking-tight text-ink transition-colors duration-300 sm:text-4xl"
          >
            Bench, circuits &amp; code.
          </h2>
          <p className="mt-3 text-base text-muted sm:text-lg">
            Arduinos, way too many soldering irons, broken gadgets waiting for a
            second life, and software prototypes built for competitions.
          </p>
        </div>

        {/* 2x2 Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {HARDWARE_BENCH.map((item) => (
            <div
              key={item.code}
              className="card-hover border border-line bg-surface/30 p-6 hover:bg-surface/60"
            >
              <div className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-muted">
                {item.code}
              </div>
              <h3 className="mt-3 text-lg font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Concrete Toolkit Index */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TOOLKIT_GROUPS.map((group) => (
            <div
              key={group.label}
              className="card-hover border border-line bg-surface/30"
            >
              <div className="border-b border-line px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-muted">
                {group.label}
              </div>
              <ul className="divide-y divide-line/70 px-4 py-1 text-sm font-medium text-ink">
                {group.items.map((skill) => (
                  <li key={skill} className="py-2">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <SectionMotto
        section="hardware"
        text="Arduino · Soldering · Python · AI"
      />
    </section>
  );
}
