import { Github, Linkedin, Instagram, Mail, ArrowUpRight } from "lucide-react";
import { RocketSidebar, type NavWaypoint } from "@/components/rocket-sidebar";
import { KSWordmark } from "@/components/ks-wordmark";
import { AboutSection } from "@/components/about-section";
import { HardwareSection } from "@/components/hardware-section";
import { MarketsSection } from "@/components/markets-section";
import { AwardsSection } from "@/components/awards-section";
import { ContactSection } from "@/components/contact-section";
import { SectionMotto } from "@/components/section-motto";
import { assetPath } from "@/lib/asset";

const WAYPOINTS: NavWaypoint[] = [
  { id: "intro", code: "01", label: "Intro" },
  { id: "about", code: "02", label: "About" },
  { id: "hardware", code: "03", label: "Hardware" },
  { id: "markets", code: "04", label: "Markets" },
  { id: "awards", code: "05", label: "Awards" },
  { id: "contact", code: "06", label: "Contact" },
];

const SPECS = [
  { key: "CLASS", value: "12th · PCM + CS" },
  { key: "BENCH", value: "Arduino · Circuits" },
  { key: "FOCUS", value: "AI · FinTech · Markets" },
  { key: "NCL '24", value: "Top 100 / 5,275" },
];

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/KABIR-SAINI",
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kabirsaini/",
    icon: Linkedin,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/gamerkabir2009/",
    icon: Instagram,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:gamerkabir2009@gmail.com",
    icon: Mail,
    external: false,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <RocketSidebar waypoints={WAYPOINTS} />

      <main className="pl-36 sm:pl-48">
        {/* 01 / Intro */}
        <section
          id="intro"
          className="flex min-h-screen flex-col justify-between border-b border-line/60 px-6 py-8 sm:px-14"
        >
          <div
            data-section-heading="intro"
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors duration-300"
          >
            01 / Intro
          </div>

          <div className="my-auto flex flex-col justify-between gap-12 py-12 lg:flex-row lg:items-center lg:gap-16">
            {/* Left: Monumental K.S. Wordmark + Name + Tagline */}
            <div className="min-w-0">
              <h1 className="select-none">
                <span className="sr-only">K.S. — Kabir Saini</span>
                <KSWordmark className="h-auto w-[clamp(220px,38vw,460px)] text-ink" />
              </h1>

              <p className="mt-6 font-sans text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Kabir Saini
              </p>

              <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-muted sm:text-lg">
                Soldering circuits, writing code, and watching the markets.
              </p>
            </div>

            {/* Right: Compact Portrait + Spec Sheet Dossier + Socials */}
            <div className="card-hover w-full max-w-[300px] shrink-0 border border-line bg-surface/40">
              {/* Portrait */}
              <div className="group relative aspect-square w-full overflow-hidden border-b border-line bg-surface">
                <img
                  src={assetPath("/images/profile.jpg")}
                  alt="Kabir Saini"
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              {/* Caption Bar */}
              <div className="flex items-center justify-between border-b border-line px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                <span>FIG 01</span>
                <span>NOIDA, IN</span>
              </div>

              {/* Spec Rows */}
              <dl className="divide-y divide-line border-b border-line font-mono text-xs">
                {SPECS.map((spec) => (
                  <div
                    key={spec.key}
                    className="flex items-center justify-between gap-4 px-3.5 py-2.5"
                  >
                    <dt className="font-semibold uppercase tracking-[0.12em] text-muted">
                      {spec.key}
                    </dt>
                    <dd className="text-right font-semibold text-ink">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Social Links */}
              <nav
                aria-label="Social links"
                className="divide-y divide-line"
              >
                {SOCIALS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="link-hover group flex items-center justify-between px-3.5 py-2.5 text-muted hover:bg-surface"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em]">
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>

          <SectionMotto
            section="intro"
            text="Noida, India · 12th Grade · PCM + CS"
          />
        </section>

        <AboutSection />
        <HardwareSection />
        <MarketsSection />
        <AwardsSection />
        <ContactSection />
      </main>
    </div>
  );
}
