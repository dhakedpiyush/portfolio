import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CAREER_CURRENT, CAREER_PATH, LINKS, PROFILE_FACTS } from "./data";
import { Mono, focusRing } from "./Panel";

const NAV = [
  { label: "Expertise", href: "#expertise" },
  { label: "Products", href: "#packages" },
  { label: "Work", href: "#engagements" },
  { label: "Experience", href: "#activity" },
  { label: "Contact", href: "#contact" },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const SCROLL_THRESHOLD = 0;
const EASE = [0.215, 0.61, 0.355, 1] as const;

/** True once the page is scrolled past the threshold (rAF-throttled). */
function useScrolled(threshold: number) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > threshold);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [threshold]);
  return scrolled;
}

/**
 * At the top: the `</>` mark. Once scrolled it crossfades into "Piyush Dhaked." in the
 * same spot. Both stay mounted in one grid cell and animate together, so the swap can
 * never leave a blank gap or get stuck when the scroll direction changes mid-animation.
 * Opacity and position only: Safari can leave text soft after animating a blur filter.
 */
function LogoMark({ scrolled }: { scrolled: boolean }) {
  const transition = { duration: 0.35, ease: EASE };
  return (
    <a
      href="#top"
      aria-label="Piyush Dhaked — back to top"
      className={cn("grid items-center justify-items-start min-h-10 rounded-[10px]", focusRing)}
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={scrolled ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
        transition={transition}
        className="col-start-1 row-start-1 text-rec-accent font-rec-mono text-[20px] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap"
      >
        {"</>"}
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={scrolled ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={transition}
        className="col-start-1 row-start-1 text-[17px] font-bold tracking-[-0.01em] whitespace-nowrap"
      >
        Piyush Dhaked<span className="text-rec-accent">.</span>
      </motion.span>
    </a>
  );
}

const resumeButton = cn(
  "inline-flex items-center gap-1 h-10 px-4 rounded-[10px] bg-rec-accent text-white font-semibold hover:bg-[#1E40AF] transition-colors",
  focusRing,
);

function ResumeLabel() {
  return (
    <>
      Résumé
      <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2.25} className="-mr-0.5" />
    </>
  );
}

export function SiteHeader() {
  const scrolled = useScrolled(SCROLL_THRESHOLD);
  const [menuOpen, setMenuOpen] = useState(false);

  // While the menu is open: close it on Escape, once the page scrolls, or if the
  // screen widens to the desktop nav.
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const startY = window.scrollY;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onScroll = () => Math.abs(window.scrollY - startY) > 24 && close();
    const desktop = window.matchMedia("(min-width: 768px)");
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header className="sticky top-0 z-50">
      {/* Full-width bar fades in once the page scrolls. Near-opaque, so text scrolling
          underneath doesn't show through as a blur. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-white/[0.97] backdrop-blur-md border-b border-rec-line shadow-[0_8px_24px_-16px_rgba(17,24,39,0.18)] transition-opacity duration-200",
          solid ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="relative max-w-[1240px] mx-auto px-[clamp(16px,3vw,40px)] box-border py-2 md:py-3 flex items-center justify-between gap-6">
        <LogoMark scrolled={scrolled} />

        <nav aria-label="Primary" className="hidden md:flex items-center gap-x-6 text-[15px] font-medium">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn("leading-[44px] rounded-md hover:text-rec-accent transition-colors", focusRing)}
            >
              {item.label}
            </a>
          ))}
          <a href={LINKS.resume} {...ext} className={resumeButton}>
            <ResumeLabel />
          </a>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <a href={LINKS.resume} {...ext} className={cn(resumeButton, "text-[14px] px-3.5")}>
            <ResumeLabel />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={cn(
              "w-10 h-10 rounded-[10px] border border-rec-line-strong bg-white text-rec-ink flex items-center justify-center",
              focusRing,
            )}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu: floats over the page (doesn't push it down); tap outside to close. */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="scrim"
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed inset-0 -z-10 bg-rec-ink/25"
            />
            <motion.nav
              key="menu"
              id="mobile-nav"
              aria-label="Primary"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="md:hidden absolute inset-x-0 top-full bg-white border-b border-rec-line shadow-[0_16px_32px_-16px_rgba(17,24,39,0.25)] px-[clamp(16px,3vw,40px)] pb-2"
            >
              <ul className="list-none m-0 p-0 flex flex-col">
                {NAV.map((item) => (
                  <li key={item.href} className="border-t border-rec-chip first:border-t-0">
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-center h-12 text-[16px] font-medium hover:text-rec-accent rounded-md",
                        focusRing,
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

const outlineButton = cn(
  "inline-flex items-center justify-center h-11 px-3 sm:px-[18px] rounded-[10px] border border-rec-line-strong text-[15px] font-semibold hover:border-rec-accent hover:text-rec-accent transition-colors",
  focusRing,
);

export function ProfileCard() {
  return (
    <motion.section
      id="top"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
      className="bg-white border border-rec-line rounded-[18px] overflow-hidden"
    >
      <div className="flex flex-wrap items-center gap-x-7 gap-y-5 p-[clamp(20px,3vw,32px)]">
        <img
          src={`${import.meta.env.BASE_URL}images/piyush.jpeg`}
          alt="Piyush Dhaked"
          width={96}
          height={96}
          className="flex-[0_0_80px] w-20 h-20 sm:flex-[0_0_96px] sm:w-24 sm:h-24 rounded-full object-cover bg-rec-line"
        />
        <div className="flex-[1_1_360px] min-w-0 flex flex-col gap-1.5">
          <Mono className="text-[12px] leading-[18px] text-rec-muted">PROFILE · SALESFORCE</Mono>
          <h1 className="m-0 text-[clamp(34px,10.2vw,40px)] sm:text-[clamp(40px,4.6vw,60px)] leading-none font-extrabold tracking-[-0.035em]">
            Piyush Dhaked
          </h1>
          <p className="mt-1 text-[17px] leading-[25px] sm:text-[18px] sm:leading-[26px] text-rec-body">
            Sr. Salesforce Developer &amp; Consultant at Celebal Technologies
          </p>
        </div>
        {/* Phones: three equal buttons across the card. */}
        <div className="w-full sm:w-auto grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
          <a href={LINKS.linkedin} {...ext} className={outlineButton}>
            LinkedIn
          </a>
          <a href={LINKS.trailhead} {...ext} className={outlineButton}>
            Trailhead
          </a>
          <a
            href={`mailto:${LINKS.email}`}
            className={cn(
              "inline-flex items-center justify-center h-11 px-3 sm:px-[18px] rounded-[10px] bg-rec-ink text-white text-[15px] font-semibold hover:bg-rec-accent transition-colors",
              focusRing,
            )}
          >
            Email
          </a>
        </div>
      </div>
      {/* Phones and tablets: a 2 × 2 grid with hairline dividers; laptops and up: one row of four. */}
      <dl className="m-0 grid grid-cols-2 gap-px lg:grid-cols-4 lg:gap-0 border-t border-rec-line bg-rec-line lg:bg-rec-subtle">
        {PROFILE_FACTS.map((fact) => (
          <div key={fact.label} className="bg-rec-subtle py-3.5 px-5 md:py-4 md:px-[clamp(20px,3vw,32px)] flex flex-col gap-0.5">
            <dt className="text-[12px] leading-4 text-rec-muted">{fact.label}</dt>
            <dd className="m-0 text-[14px] leading-5 md:text-[15px] md:leading-[22px] font-semibold">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </motion.section>
  );
}

const CHEVRON_FIRST = "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%)";
const CHEVRON_MID =
  "polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%, 16px 50%)";
const CHEVRON_LAST = "polygon(0 0, 100% 0, 100% 100%, 0 100%, 16px 50%)";

/* The same path turned on its side for narrow screens: each step points down into the next. */
const DOWN_FIRST = "polygon(0 0, 100% 0, 100% calc(100% - 10px), 50% 100%, 0 calc(100% - 10px))";
const DOWN_MID =
  "polygon(0 0, 50% 10px, 100% 0, 100% calc(100% - 10px), 50% 100%, 0 calc(100% - 10px))";
const DOWN_LAST = "polygon(0 0, 50% 10px, 100% 0, 100% 100%, 0 100%)";

export function CareerPath() {
  return (
    <motion.section
      aria-label="Career path"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08, ease: [0.215, 0.61, 0.355, 1] }}
      className="bg-white border border-rec-line rounded-[18px] py-[18px] px-[clamp(16px,2.4vw,24px)] flex flex-col gap-3.5"
    >
      <div className="flex justify-between items-center gap-3">
        <h2 className="m-0 text-[16px] leading-[22px] font-bold">Career path</h2>
        <Mono className="text-[12px] leading-[18px] text-rec-muted">2022 → NOW</Mono>
      </div>
      {/* Narrow screens: vertical path, no sideways scrolling. */}
      <ol className="lg:hidden list-none m-0 p-0 flex flex-col gap-1">
        {CAREER_PATH.map((step, i) => (
          <li
            key={step.title}
            style={{ clipPath: i === 0 ? DOWN_FIRST : DOWN_MID }}
            className={cn(
              "flex items-center justify-between gap-3 px-4 pb-[19px] bg-rec-tint text-rec-tint-ink",
              i === 0 ? "pt-[11px]" : "pt-[19px]",
            )}
          >
            <span className="text-[14px] leading-[18px] font-bold">✓ {step.title}</span>
            <Mono className="flex-none text-[11px] leading-4">{step.year}</Mono>
          </li>
        ))}
        <li
          aria-current="step"
          style={{ clipPath: DOWN_LAST }}
          className="flex items-center justify-between gap-3 px-4 pt-[19px] pb-3 bg-rec-accent text-white"
        >
          <span className="text-[14px] leading-[18px] font-bold">{CAREER_CURRENT.title}</span>
          <Mono className="flex-none text-[11px] leading-4">{CAREER_CURRENT.year}</Mono>
        </li>
      </ol>

      <div className="hidden lg:block">
        <ol className="list-none m-0 p-0 flex gap-1">
          {CAREER_PATH.map((step, i) => (
            <li
              key={step.title}
              style={{ clipPath: i === 0 ? CHEVRON_FIRST : CHEVRON_MID }}
              className={cn(
                "flex-[1_1_0] h-14 pr-7 box-border bg-rec-tint text-rec-tint-ink flex flex-col justify-center",
                i === 0 ? "pl-[18px]" : "pl-[30px]",
              )}
            >
              <span className="text-[14px] leading-[18px] font-bold">✓ {step.title}</span>
              <Mono className="text-[11px] leading-4">{step.year}</Mono>
            </li>
          ))}
          <li
            aria-current="step"
            style={{ clipPath: CHEVRON_LAST }}
            className="flex-[1.3_1_0] h-14 pr-6 pl-[30px] box-border bg-rec-accent text-white flex flex-col justify-center"
          >
            <span className="text-[14px] leading-[18px] font-bold">{CAREER_CURRENT.title}</span>
            <Mono className="text-[11px] leading-4">{CAREER_CURRENT.year}</Mono>
          </li>
        </ol>
      </div>
    </motion.section>
  );
}
