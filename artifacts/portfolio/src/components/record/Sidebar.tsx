import { useRef, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { CERTIFICATIONS, EXPERIENCE, LINKS } from "./data";
import { Mono, Panel, PanelHeader, focusRing } from "./Panel";

/* ── Experience timeline ──────────────────────────────────────────── */

export function ExperienceTimeline() {
  return (
    <Panel id="activity">
      <PanelHeader title="Experience" compact />
      <ol className="list-none m-0 pt-[18px] px-[22px] pb-2 flex flex-col">
        {EXPERIENCE.map((item, i) => {
          const last = i === EXPERIENCE.length - 1;
          return (
            <li key={item.date} className="flex gap-3.5">
              <div aria-hidden="true" className="flex flex-col items-center flex-[0_0_14px]">
                {item.current ? (
                  <span className="w-3 h-3 rounded-full bg-rec-accent mt-1" />
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full border-2 border-[#9CA3AF] box-border mt-[5px]" />
                )}
                {!last && <span className="flex-auto w-[1.5px] bg-rec-line mt-1" />}
              </div>
              <div className={cn("flex-auto flex flex-col gap-0.5", last ? "pb-3.5" : "pb-[18px]")}>
                <Mono className="text-[11px] leading-4 text-rec-muted">{item.date}</Mono>
                <span className="text-[14px] leading-5 font-bold">
                  {item.title}{" "}
                  {item.current && (
                    <span className="text-[11px] font-semibold py-0.5 px-[7px] rounded-full bg-rec-accent text-white align-[1px]">
                      Current
                    </span>
                  )}
                </span>
                <span className="text-[13px] leading-[19px] text-rec-body">{item.detail}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}

/* ── Certifications ───────────────────────────────────────────────── */

export function Certifications() {
  return (
    <Panel id="certifications">
      <PanelHeader title={`Certifications (${CERTIFICATIONS.length})`} compact />
      <ul className="list-none m-0 py-1.5 px-[22px] flex flex-col">
        {CERTIFICATIONS.map((cert, i) => (
          <li
            key={cert.name}
            className={cn(
              "flex items-center gap-3 py-2.5",
              i < CERTIFICATIONS.length - 1 && "border-b border-rec-chip",
            )}
          >
            <span
              aria-hidden="true"
              className="flex-[0_0_32px] w-8 h-8 rounded-lg bg-rec-tint text-rec-tint-ink flex items-center justify-center"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="9" r="6" />
                <path d="M8.5 13.9 7 22l5-3 5 3-1.5-8.1" />
              </svg>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="text-[14px] leading-5 font-semibold">{cert.name}</span>
              <span className="text-[12px] leading-4 text-rec-muted">{cert.area}</span>
            </div>
          </li>
        ))}
      </ul>
      <a
        href={LINKS.verifyCerts}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "block py-3 px-[22px] border-t border-rec-line text-[13px] leading-5 font-semibold text-rec-accent hover:underline underline-offset-4",
          focusRing,
        )}
      >
        Verify certifications ↗
      </a>
    </Panel>
  );
}

/* ── Contact (Salesforce Web-to-Case) ─────────────────────────────── */

const SF_ORG_ID = "00D5i000003MHvH";
const SF_ENDPOINT = `https://webto.salesforce.com/servlet/servlet.WebToCase?encoding=UTF-8&orgId=${SF_ORG_ID}`;

function ordinal(n: number): string {
  if (n > 3 && n < 21) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

/** Case subject, e.g. "John 12th December 2026". */
function buildSubject(fullName: string): string {
  const firstName = fullName.trim().split(" ")[0];
  const now = new Date();
  const month = now.toLocaleString("default", { month: "long" });
  return `${firstName} ${ordinal(now.getDate())} ${month} ${now.getFullYear()}`;
}

const fieldClass = cn(
  // 16px on phones: iOS Safari zooms the page into any field smaller than that.
  "w-full box-border rounded-[10px] bg-[#1F2937] border border-[#374151] px-3.5 py-2.5 text-[16px] sm:text-[14px] leading-5 text-white placeholder:text-[#9CA3AF] outline-none transition-colors resize-none",
  "hover:border-[#4B5563] focus:border-rec-sky focus:ring-2 focus:ring-rec-sky/25",
);
const labelClass = "block mb-1.5 font-rec-mono text-[11px] leading-4 tracking-[0.04em] text-[#9CA3AF]";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    if (subjectRef.current) subjectRef.current.value = buildSubject(name);

    setSubmitting(true);
    formRef.current?.submit();

    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
      confetti({
        particleCount: 90,
        spread: 65,
        origin: { y: 0.7 },
        colors: ["#1D4ED8", "#BFD3FE", "#0F766E"],
      });
      setTimeout(() => setSent(false), 5000);
    }, 1800);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
      className="bg-rec-ink text-white rounded-[18px] py-6 px-[22px] flex flex-col gap-3"
    >
      {/* Web-to-Case posts into this frame so the page doesn't navigate away. */}
      <iframe name="sf-case-frame" title="Contact form submission" className="hidden" />

      <h2 className="m-0 text-[26px] leading-8 font-extrabold tracking-[-0.02em]">Say hello.</h2>
      <p className="m-0 text-[14px] leading-[22px] text-[#D1D5DB]">
        Always happy to talk Salesforce architecture, Agentforce, or bringing Databricks into Salesforce.
      </p>
      <a
        href={`mailto:${LINKS.email}`}
        className={cn(
          "self-start text-white text-[15px] leading-[44px] font-semibold underline underline-offset-4 [overflow-wrap:anywhere] hover:text-rec-sky rounded",
          focusRing,
        )}
      >
        {LINKS.email}
      </a>

      <form
        ref={formRef}
        action={SF_ENDPOINT}
        method="POST"
        target="sf-case-frame"
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 pt-3 border-t border-[#1F2937]"
      >
        <input type="hidden" name="orgid" value={SF_ORG_ID} />
        <input type="hidden" name="retURL" value="https://piyushdhaked.com" />
        <input type="hidden" name="external" value="1" />
        <input type="hidden" name="subject" ref={subjectRef} />

        <div>
          <label htmlFor="name" className={labelClass}>
            NAME
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={80}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            EMAIL
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={80}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="description" className={labelClass}>
            MESSAGE
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Hello Piyush..."
            className={fieldClass}
          />
        </div>
        <button
          type="submit"
          disabled={submitting || sent}
          className={cn(
            "h-11 rounded-[10px] text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:cursor-not-allowed",
            sent
              ? "bg-[#DCFCE7] text-[#166534]"
              : "bg-rec-accent text-white hover:bg-[#1E40AF] disabled:opacity-70",
            focusRing,
          )}
        >
          {submitting ? (
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : sent ? (
            "Message sent ✓"
          ) : (
            <>
              Send message <Send size={14} />
            </>
          )}
        </button>
        <p className="m-0 text-[11px] leading-4 text-[#9CA3AF]">
          Built with Brevo &amp; Salesforce — 'cause Salesforce gives only 15 emails/day on Dev orgs 🥲
        </p>
      </form>

      <div className="flex flex-wrap gap-2 pt-1">
        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center h-10 px-3.5 rounded-[10px] bg-white text-rec-ink text-[14px] font-semibold hover:bg-rec-sky transition-colors",
            focusRing,
          )}
        >
          LinkedIn
        </a>
        <a
          href={LINKS.trailhead}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center h-10 px-3.5 rounded-[10px] border border-rec-muted text-white text-[14px] font-semibold hover:border-white transition-colors",
            focusRing,
          )}
        >
          Trailhead
        </a>
      </div>
    </motion.section>
  );
}
