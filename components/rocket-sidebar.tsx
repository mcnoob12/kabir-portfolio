"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { KSWordmark } from "./ks-wordmark";

export interface NavWaypoint {
  id: string;
  code: string;
  label: string;
}

interface RocketSidebarProps {
  waypoints: NavWaypoint[];
}

export function RocketSidebar({ waypoints }: RocketSidebarProps) {
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [isMoving, setIsMoving] = useState(false);
  const [activeId, setActiveId] = useState(waypoints[0]?.id ?? "intro");
  const [mobileLabelVisible, setMobileLabelVisible] = useState(false);

  const lastScrollY = useRef(0);
  const prevActiveId = useRef(waypoints[0]?.id ?? "intro");
  const stopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const labelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafId = useRef<number | null>(null);

  const flashMobileLabel = () => {
    setMobileLabelVisible(true);
    if (labelTimer.current) clearTimeout(labelTimer.current);
    labelTimer.current = setTimeout(() => {
      setMobileLabelVisible(false);
    }, 1500);
  };

  useEffect(() => {
    document.documentElement.dataset.section = activeId;
    if (prevActiveId.current !== activeId) {
      prevActiveId.current = activeId;
      flashMobileLabel();
    }
  }, [activeId]);

  useEffect(() => {
    const computeOffsets = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      const raw = waypoints.map((wp, idx) => {
        const el = document.getElementById(wp.id);
        if (!el) return idx === 0 ? 0 : maxScroll;
        const top = Math.round(el.getBoundingClientRect().top + scrollY);
        if (idx === waypoints.length - 1) {
          return Math.min(Math.max(0, top), maxScroll);
        }
        return Math.max(0, top);
      });

      for (let i = 1; i < raw.length; i++) {
        if (raw[i] < raw[i - 1]) {
          raw[i] = raw[i - 1];
        }
      }

      return { scrollY, maxScroll, offsets: raw };
    };

    const updateScroll = () => {
      const { scrollY, offsets } = computeOffsets();
      const count = waypoints.length;
      let nextProgress = 0;
      let activeIndex = 0;

      if (count > 1) {
        if (scrollY <= offsets[0]) {
          nextProgress = 0;
          activeIndex = 0;
        } else if (scrollY >= offsets[count - 1]) {
          nextProgress = 1;
          activeIndex = count - 1;
        } else {
          for (let i = 0; i < count - 1; i++) {
            const start = offsets[i];
            const end = offsets[i + 1];
            if (scrollY >= start && scrollY <= end) {
              const span = Math.max(1, end - start);
              const t = (scrollY - start) / span;
              nextProgress = (i + t) / (count - 1);
              activeIndex = t >= 0.5 ? i + 1 : i;
              break;
            }
          }
        }
      }

      const delta = scrollY - lastScrollY.current;
      if (Math.abs(delta) > 0.5) {
        setDirection(delta > 0 ? "down" : "up");
        setIsMoving(true);

        if (stopTimer.current) clearTimeout(stopTimer.current);
        stopTimer.current = setTimeout(() => {
          setIsMoving(false);
        }, 160);
      }

      lastScrollY.current = scrollY;
      setProgress(Math.min(1, Math.max(0, nextProgress)));
      setActiveId(waypoints[activeIndex]?.id ?? waypoints[0]?.id ?? "intro");
    };

    const onScroll = () => {
      if (rafId.current !== null) return;
      rafId.current = window.requestAnimationFrame(() => {
        try {
          updateScroll();
        } finally {
          rafId.current = null;
        }
      });
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && document.body) {
      resizeObserver = new ResizeObserver(onScroll);
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      resizeObserver?.disconnect();
      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
      if (stopTimer.current) clearTimeout(stopTimer.current);
      if (labelTimer.current) clearTimeout(labelTimer.current);
    };
  }, [waypoints]);

  const scrollToSection = (id: string) => {
    flashMobileLabel();
    const el = document.getElementById(id);
    if (!el) return;
    const targetTop = Math.max(
      0,
      Math.round(el.getBoundingClientRect().top + window.scrollY)
    );
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const altitudePercent = Math.round(progress * 100)
    .toString()
    .padStart(2, "0");

  const activeTone = `var(--tone-${activeId})`;
  const activeWaypoint =
    waypoints.find((w) => w.id === activeId) ?? waypoints[0];

  return (
    <aside
      aria-label="Page navigation"
      className="fixed inset-y-0 left-0 z-40 flex w-11 flex-col items-center justify-between border-r border-line bg-canvas/95 px-1.5 py-4 backdrop-blur-sm md:w-48 md:items-stretch md:px-5 md:py-5"
    >
      {/* Top: Brand mark (desktop) + Light / Dark Mode Toggle */}
      <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("intro");
          }}
          className="hidden items-center text-ink transition-opacity hover:opacity-80 md:inline-flex"
          aria-label="Back to top"
        >
          <KSWordmark size="sm" />
        </a>
        <ThemeToggle />
      </div>

      {/* Middle: Vertical Rocket Rail */}
      <div className="relative my-8 flex w-full flex-1 items-center justify-center md:my-10 md:justify-start">
        <div className="relative h-full w-full max-h-[440px]">
          {/* Vertical hairline rail */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-line md:left-3" />

          {/* Filled progress trail tinted to active section */}
          <div
            className="absolute left-1/2 top-0 w-px -translate-x-1/2 transition-[background-color] duration-200 md:left-3"
            style={{
              height: `${progress * 100}%`,
              backgroundColor: activeTone,
              opacity: 0.8,
            }}
          />

          {/* Section waypoint ticks (detent switches on mobile, always-labeled on desktop) */}
          {waypoints.map((wp, idx) => {
            const topPct =
              waypoints.length > 1 ? (idx / (waypoints.length - 1)) * 100 : 0;
            const isActive = activeId === wp.id;
            const wpTone = `var(--tone-${wp.id})`;

            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => scrollToSection(wp.id)}
                style={{ top: `${topPct}%` }}
                aria-label={`Jump to ${wp.label}`}
                className="group absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center p-2 focus:outline-none md:left-3 md:right-0 md:translate-x-0 md:gap-4 md:p-0 md:text-left"
              >
                {/* Tactile detent tick / dot */}
                <span
                  className={`block shrink-0 rounded-full transition-all duration-200 md:-translate-x-1/2 ${
                    isActive
                      ? "h-2 w-2 scale-125 md:h-1.5 md:w-1.5"
                      : "h-1.5 w-1.5 bg-muted/50 group-hover:scale-125 group-hover:bg-ink"
                  }`}
                  style={isActive ? { backgroundColor: wpTone } : undefined}
                />

                {/* Always-visible label on desktop */}
                <span
                  className={`hidden items-baseline gap-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-200 md:flex ${
                    isActive
                      ? "font-bold"
                      : "font-semibold text-muted group-hover:text-ink"
                  }`}
                  style={isActive ? { color: wpTone } : undefined}
                >
                  <span className="text-[11px] opacity-75">{wp.code}</span>
                  <span>{wp.label}</span>
                </span>
              </button>
            );
          })}

          {/* Mobile Tactile Spinner Readout Pill — snaps out when landing on a section */}
          <div
            className={`pointer-events-none absolute left-full z-50 ml-2.5 -translate-y-1/2 transition-all duration-200 ease-out md:hidden ${
              mobileLabelVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-2 opacity-0"
            }`}
            style={{ top: `${progress * 100}%` }}
          >
            <div
              className="flex items-center gap-2 whitespace-nowrap border bg-canvas/95 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] shadow-sm backdrop-blur-md"
              style={{ borderColor: activeTone, color: activeTone }}
            >
              <span className="opacity-75">{activeWaypoint?.code}</span>
              <span>{activeWaypoint?.label}</span>
            </div>
          </div>

          {/* Minimal Geometric Rocket */}
          <div
            className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 md:left-3"
            style={{ top: `${progress * 100}%` }}
          >
            <div
              className="transition-transform duration-300 ease-out"
              style={{
                transform:
                  direction === "down" ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              <svg
                width="18"
                height="28"
                viewBox="0 0 20 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="overflow-visible text-ink md:h-[30px] md:w-[20px]"
                aria-hidden="true"
              >
                {/* Left & Right Minimal Fins */}
                <path
                  d="M6.5 16.5L3 20.5V22H6.5V16.5Z"
                  fill="currentColor"
                  opacity="0.85"
                />
                <path
                  d="M13.5 16.5L17 20.5V22H13.5V16.5Z"
                  fill="currentColor"
                  opacity="0.85"
                />

                {/* Fuselage */}
                <path
                  d="M10 1.5C7.6 5.2 6.5 9.2 6.5 14.2V21H13.5V14.2C13.5 9.2 12.4 5.2 10 1.5Z"
                  fill="var(--canvas)"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />

                {/* Porthole tinted with active section tone */}
                <circle
                  cx="10"
                  cy="11.5"
                  r="1.7"
                  style={{ fill: activeTone, transition: "fill 250ms ease" }}
                />

                {/* Nozzle */}
                <path
                  d="M8 21H12L11.2 23H8.8L8 21Z"
                  fill="currentColor"
                />

                {/* Thruster Flame */}
                <path
                  d="M8.8 23.4L10 29.5L11.2 23.4H8.8Z"
                  fill="var(--thruster)"
                  className={
                    isMoving
                      ? "rocket-flame opacity-100 transition-opacity duration-150"
                      : "opacity-0 transition-opacity duration-200"
                  }
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom: Subtle Altitude / Progress Readout */}
      <div className="flex items-center justify-center font-mono text-[10px] font-semibold uppercase tracking-widest text-muted select-none md:justify-between md:text-xs">
        <span className="hidden md:inline">ALT</span>
        <span
          style={{ color: activeTone }}
          className="transition-colors duration-200"
        >
          {altitudePercent}%
        </span>
      </div>
    </aside>
  );
}
