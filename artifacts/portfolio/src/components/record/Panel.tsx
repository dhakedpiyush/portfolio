import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE = [0.215, 0.61, 0.355, 1] as const;

type PanelProps = {
  id?: string;
  label?: string;
  className?: string;
  children: ReactNode;
};

/** White record card: 18px radius, 1px #E5E7EB border. Fades up once on scroll. */
export function Panel({ id, label, className, children }: PanelProps) {
  return (
    <motion.section
      id={id}
      aria-label={label}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: EASE }}
      className={cn(
        "bg-white border border-rec-line rounded-[18px] overflow-hidden",
        className,
      )}
    >
      {children}
    </motion.section>
  );
}

type PanelHeaderProps = {
  title: ReactNode;
  aside?: ReactNode;
  /** Aside column cards use 22px side padding, main column cards 24px. */
  compact?: boolean;
};

export function PanelHeader({ title, aside, compact }: PanelHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap justify-between items-center gap-x-3 gap-y-1 py-4 border-b border-rec-line",
        compact ? "px-[22px]" : "px-5 sm:px-6",
      )}
    >
      <h2 className="m-0 text-[16px] leading-[22px] font-bold">{title}</h2>
      {aside}
    </div>
  );
}

/** JetBrains Mono eyebrow / meta label. */
export function Mono({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cn("font-rec-mono", className)}>{children}</span>;
}

export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rec-accent";
