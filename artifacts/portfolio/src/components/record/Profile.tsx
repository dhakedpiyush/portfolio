import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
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

const SCROLL_THRESHOLD = 50;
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
 * At the top: the `</>` badge. Once scrolled it crossfades into "Piyush Dhaked." in the
 * same spot. Both stay mounted in one grid cell and animate together, so the swap can
 * never leave a blank gap or get stuck when the scroll direction changes mid-animation.
 */
function LogoMark({ scrolled }: { scrolled: boolean }) {
  const transition = { duration: 0.4, ease: EASE };
  return (
    <a
      href="#top"
      aria-label="Piyush Dhaked — back to top"
      className={cn("grid items-center justify-items-start min-h-11 rounded-[10px]", focusRing)}
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={
          scrolled
            ? { opacity: 0, y: -10, scale: 0.8, filter: "blur(4px)" }
            : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
        }
        transition={transition}
        className="col-start-1 row-start-1 origin-left w-9 h-9 rounded-[10px] bg-rec-accent text-white flex items-center justify-center font-rec-mono text-[13px] font-medium tracking-[-0.06em]"
      >
        {"</>"}
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={
          scrolled
            ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, y: 10, scale: 0.92, filter: "blur(4px)" }
        }
        transition={transition}
        className="col-start-1 row-start-1 origin-left text-[17px] font-bold tracking-[-0.01em] whitespace-nowrap"
      >
        Piyush Dhaked<span className="text-rec-accent">.</span>
      </motion.span>
    </a>
  );
}

const resumeButton = cn(
  "inline-flex items-center h-10 px-4 rounded-[10px] bg-rec-accent text-white font-semibold hover:bg-[#1E40AF] transition-colors",
  focusRing,
);

export function SiteHeader() {
  const scrolled = useScrolled(SCROLL_THRESHOLD);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header className="sticky top-0 z-50">
      {/* Full-width bar fades in once the page scrolls. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-white/85 backdrop-blur-md border-b border-rec-line shadow-[0_8px_24px_-16px_rgba(17,24,39,0.18)] transition-opacity duration-300",
          solid ? "opacity-100" : "opacity-0",
        )}
      />
      <div className="relative max-w-[1240px] mx-auto px-[clamp(16px,3vw,40px)] box-border py-3 flex items-center justify-between gap-6">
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
            Résumé ↗
          </a>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <a href={LINKS.resume} {...ext} className={cn(resumeButton, "text-[14px] px-3.5")}>
            Résumé ↗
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

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Primary"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden relative border-b border-rec-line bg-white px-[clamp(16px,3vw,40px)] pb-3"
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
        )}
      </AnimatePresence>
    </header>
  );
}

const outlineButton = cn(
  "inline-flex items-center h-11 px-[18px] rounded-[10px] border border-rec-line-strong text-[15px] font-semibold hover:border-rec-accent hover:text-rec-accent transition-colors",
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
          className="flex-[0_0_96px] w-24 h-24 rounded-full object-cover bg-rec-line"
        />
        <div className="flex-[1_1_360px] min-w-0 flex flex-col gap-1.5">
          <Mono className="text-[12px] leading-[18px] text-rec-muted">PROFILE · SALESFORCE</Mono>
          <h1 className="m-0 text-[clamp(40px,4.6vw,60px)] leading-none font-extrabold tracking-[-0.035em]">
            Piyush Dhaked
          </h1>
          <p className="mt-1 text-[18px] leading-[26px] text-rec-body">
            Sr. Salesforce Developer &amp; Consultant at Celebal Technologies
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href={LINKS.linkedin} {...ext} className={outlineButton}>
            LinkedIn
          </a>
          <a href={LINKS.trailhead} {...ext} className={outlineButton}>
            Trailhead
          </a>
          <a
            href={`mailto:${LINKS.email}`}
            className={cn(
              "inline-flex items-center h-11 px-[18px] rounded-[10px] bg-rec-ink text-white text-[15px] font-semibold hover:bg-rec-accent transition-colors",
              focusRing,
            )}
          >
            Email
          </a>
        </div>
      </div>
      <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] border-t border-rec-line bg-rec-subtle">
        {PROFILE_FACTS.map((fact) => (
          <div key={fact.label} className="py-4 px-[clamp(20px,3vw,32px)] flex flex-col gap-0.5">
            <dt className="text-[12px] leading-4 text-rec-muted">{fact.label}</dt>
            <dd className="m-0 text-[15px] leading-[22px] font-semibold">{fact.value}</dd>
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
      <div className="overflow-x-auto">
        <ol className="list-none m-0 p-0 min-w-[900px] flex gap-1">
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
