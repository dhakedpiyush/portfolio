import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { SKILL_CATEGORIES, type SkillCategory } from "./data";
import { Mono, Panel, PanelHeader, focusRing } from "./Panel";

const ITEM_HEIGHT = 48;
const AUTO_PLAY_INTERVAL = 3500;
const WARM_INTERVAL = 5000; // the longer "Beyond Development" list gets more time
const COUNT = SKILL_CATEGORIES.length;

const wrap = (v: number) => ((((v + COUNT / 2) % COUNT) + COUNT) % COUNT) - COUNT / 2;
const pad = (n: number) => String(n).padStart(2, "0");

/** Per-category colours: blue for technical categories, amber for the people-skills one. */
function tone(category: SkillCategory) {
  return category.tone === "warm"
    ? { solid: "#B45309", tint: "#FEF3C7", ink: "#92400E", border: "rgba(180,83,9,0.45)" }
    : { solid: "#1D4ED8", tint: "#DBE4FA", ink: "#1E3A8A", border: "#D1D5DB" };
}

const arrowButton = cn(
  "w-8 h-8 rounded-lg bg-white border border-rec-line-strong text-rec-body flex items-center justify-center hover:border-rec-accent hover:text-rec-accent transition-colors",
  focusRing,
);

function StepButtons({ onPrev, onNext, className }: { onPrev: () => void; onNext: () => void; className?: string }) {
  return (
    <div className={cn("gap-1.5", className)}>
      <button type="button" onClick={onPrev} aria-label="Previous category" className={arrowButton}>
        <ChevronUp size={16} />
      </button>
      <button type="button" onClick={onNext} aria-label="Next category" className={arrowButton}>
        <ChevronDown size={16} />
      </button>
    </div>
  );
}

/** Icon, name, count and skill chips for one category. */
function CategoryDetail({ category, animate }: { category: SkillCategory; animate?: boolean }) {
  const t = tone(category);
  const Icon = category.icon;
  return (
    <>
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <span
          aria-hidden="true"
          className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ background: t.tint, color: t.ink }}
        >
          <Icon size={20} />
        </span>
        <div className="flex flex-col">
          <h3 className="m-0 text-[17px] leading-[22px] font-bold">{category.label}</h3>
          <Mono className="text-[11px] leading-4 text-rec-muted">{category.skills.length} SKILLS</Mono>
        </div>
      </div>
      <ul className="list-none m-0 p-0 flex flex-wrap gap-1.5 sm:gap-2">
        {category.skills.map((skill, i) => (
          <motion.li
            key={skill}
            initial={animate ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: i * 0.025, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="inline-flex items-center gap-2 py-1.5 px-2.5 sm:py-[7px] sm:px-3 rounded-lg bg-white border border-rec-line-strong text-[13px] sm:text-[13.5px] leading-[18px] font-medium"
          >
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: t.solid }} />
            {skill}
          </motion.li>
        ))}
      </ul>
    </>
  );
}

export function TechnicalExpertise() {
  const [step, setStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { margin: "-80px" });

  const currentIndex = ((step % COUNT) + COUNT) % COUNT;
  const active = SKILL_CATEGORIES[currentIndex];
  const activeTone = tone(active);

  const next = useCallback(() => setStep((s) => s + 1), []);
  const prev = useCallback(() => setStep((s) => s - 1), []);
  const select = (index: number) => setStep((s) => s + wrap(index - currentIndex));

  // Auto-advance while the card is on screen. Keyed on `step`, so every move —
  // automatic or a click — restarts the countdown instead of stopping it.
  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(next, active.tone === "warm" ? WARM_INTERVAL : AUTO_PLAY_INTERVAL);
    return () => clearTimeout(id);
  }, [step, next, inView, active.tone]);

  return (
    <Panel id="expertise" label="Technical expertise">
      <PanelHeader
        title="Technical expertise"
        aside={
          <div className="flex items-center gap-3">
            <Mono className="text-[12px] leading-[18px] text-rec-muted">
              {pad(currentIndex + 1)} / {pad(COUNT)}
            </Mono>
            {/* Phones: the arrows live up here so they never cover a category. */}
            <StepButtons onPrev={prev} onNext={next} className="flex sm:hidden" />
          </div>
        }
      />
      <div
        ref={sectionRef}
        className="flex flex-col sm:flex-row sm:min-h-[340px]"
      >
        {/* Category wheel */}
        <div className="relative sm:flex-[0_0_244px] h-[248px] sm:h-auto bg-rec-subtle border-b sm:border-b-0 sm:border-r border-rec-line overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-14 z-20 pointer-events-none bg-gradient-to-b from-rec-subtle to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-14 z-20 pointer-events-none bg-gradient-to-t from-rec-subtle to-transparent" />

          <ul className="list-none m-0 p-0 absolute inset-0" aria-label="Skill categories">
            {SKILL_CATEGORIES.map((category, index) => {
              const distance = wrap(index - currentIndex);
              const isActive = distance === 0;
              const visible = Math.abs(distance) <= 2;
              const t = tone(category);
              const Icon = category.icon;
              return (
                <motion.li
                  key={category.id}
                  initial={false}
                  animate={{
                    y: distance * ITEM_HEIGHT,
                    opacity: visible ? 1 - Math.abs(distance) * 0.28 : 0,
                    scale: visible ? 1 : 0.85,
                  }}
                  transition={{ type: "spring", stiffness: 150, damping: 20, mass: 0.8 }}
                  style={{ height: ITEM_HEIGHT, marginTop: -ITEM_HEIGHT / 2 }}
                  className="absolute inset-x-0 top-1/2 flex items-center justify-center sm:justify-start px-5"
                >
                  <button
                    type="button"
                    onClick={() => select(index)}
                    aria-current={isActive ? "true" : undefined}
                    tabIndex={visible ? 0 : -1}
                    className={cn(
                      "inline-flex items-center gap-2.5 h-[38px] px-4 rounded-[10px] border text-[14px] font-semibold whitespace-nowrap transition-colors duration-300",
                      focusRing,
                    )}
                    style={
                      isActive
                        ? { background: t.solid, borderColor: t.solid, color: "#FFFFFF" }
                        : {
                            background: "#FFFFFF",
                            borderColor: t.border,
                            color: category.tone === "warm" ? t.solid : "#374151",
                          }
                    }
                  >
                    <Icon size={16} className="shrink-0" />
                    {category.label}
                  </button>
                </motion.li>
              );
            })}
          </ul>

          <StepButtons onPrev={prev} onNext={next} className="hidden sm:flex absolute z-30 right-3 bottom-3" />
        </div>

        {/* Active category */}
        <div className="flex-1 min-w-0 relative overflow-hidden p-5 sm:p-6">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-[background] duration-500"
            style={{ background: `radial-gradient(ellipse at top right, ${activeTone.tint}, transparent 60%)` }}
          />
          <div className="relative grid">
            {/* Invisible copies of every category hold the card at its tallest, so it
                doesn't resize (and push the rest of the page around) as it auto-plays. */}
            {SKILL_CATEGORIES.map((category) => (
              <div key={category.id} aria-hidden="true" className="[grid-area:1/1] invisible">
                <CategoryDetail category={category} />
              </div>
            ))}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.28, ease: "easeInOut" }}
                className="[grid-area:1/1] relative"
              >
                <CategoryDetail category={active} animate />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Panel>
  );
}
