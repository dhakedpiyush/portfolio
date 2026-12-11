import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  CURRENT_ENGAGEMENT,
  ENGAGEMENTS,
  FEATURED_ENGAGEMENT,
  type Engagement,
  type FeaturedEngagement as FeaturedEngagementData,
  type EngagementVariant,
  type FlowStep,
} from "./data";
import { Mono, Panel, PanelHeader } from "./Panel";

/* ── About ────────────────────────────────────────────────────────── */

export function AboutCard() {
  return (
    <Panel label="About">
      <PanelHeader title="About" />
      <div className="pt-5 px-6 pb-6 flex flex-col gap-3.5">
        <p className="m-0 text-[17px] leading-7 text-pretty">
          I design how Salesforce fits with the systems around it — ERPs, payment gateways, data
          platforms — and then build it in Apex and Lightning Web Components.
        </p>
        <p className="m-0 text-[16px] leading-[26px] text-rec-body text-pretty">
          Four and a half years in, I've delivered for aircraft-parts makers, a bank, a business
          school, a travel brand and manufacturers across four continents, and led the design and
          build of four managed packages.
        </p>
      </div>
    </Panel>
  );
}

/* ── Current work: Salesforce ⇄ Databricks ────────────────────────── */

function FlowNode({ title, sub, primary }: { title: string; sub: string; primary?: boolean }) {
  return (
    <div
      className={cn(
        "flex-[1_1_0] py-3 px-3.5 bg-white rounded-[10px] flex flex-col gap-0.5",
        primary ? "border-[1.5px] border-rec-accent" : "border border-rec-line-strong",
      )}
    >
      <span className="text-[14px] leading-5 font-bold">{title}</span>
      <span className="text-[12px] leading-4 text-rec-muted">{sub}</span>
    </div>
  );
}

function Connector({ label, direction }: { label: string; direction: "out" | "back" }) {
  return (
    <div className="flex-[0_0_200px] flex flex-col gap-1 px-3">
      <Mono className="text-[11px] leading-[14px] text-rec-body text-center">{label}</Mono>
      <div aria-hidden="true" className="flex items-center text-rec-accent">
        {direction === "out" ? (
          <>
            <span className="flex-auto h-[1.5px] bg-current" />
            <svg width="7" height="10" viewBox="0 0 7 10" className="flex-none">
              <path d="M1 1 L6 5 L1 9" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </>
        ) : (
          <>
            <svg width="7" height="10" viewBox="0 0 7 10" className="flex-none">
              <path d="M6 1 L1 5 L6 9" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="flex-auto h-0 border-t-[1.5px] border-dashed border-current" />
          </>
        )}
      </div>
    </div>
  );
}

export function CurrentWork() {
  return (
    <Panel label="Current work">
      <PanelHeader
        title="Current work · Celebal Technologies"
        aside={
          <span className="text-[12px] leading-4 font-semibold py-1 px-2.5 rounded-full bg-rec-tint text-rec-tint-ink">
            Since Jul 2026
          </span>
        }
      />
      <div className="overflow-x-auto bg-rec-subtle">
        <div className="min-w-[640px] box-border pt-[22px] px-6 pb-5 flex flex-col gap-3">
          <div className="flex font-rec-mono text-[11px] leading-4 font-medium tracking-[0.06em]">
            <span className="flex-[1_1_0] text-center text-rec-accent">SALESFORCE</span>
            <span className="flex-[0_0_200px]" />
            <span className="flex-[1_1_0] text-center text-rec-muted">DATABRICKS</span>
          </div>

          <div className="rounded-xl bg-rec-wash pt-3 px-3.5 pb-4 flex flex-col gap-2.5">
            <span className="text-[13px] leading-[18px] font-bold text-rec-tint-ink">1 — Ingest and process</span>
            <div className="flex items-center">
              <FlowNode title="Source of truth" sub="Salesforce records" primary />
              <Connector label="data ingested" direction="out" />
              <FlowNode title="AI solution" sub="Processes the ingested data" />
            </div>
          </div>

          <div className="rounded-xl bg-rec-chip pt-3 px-3.5 pb-4 flex flex-col gap-2.5">
            <span className="text-[13px] leading-[18px] font-bold text-rec-body">2 — Writeback</span>
            <div className="flex items-center">
              <FlowNode title="Writeback handled" sub="Responses applied in Salesforce" primary />
              <Connector label="writeback responses" direction="back" />
              <FlowNode title="AI responses" sub="Results sent back" />
            </div>
          </div>

          <div className="flex gap-5 font-rec-mono text-[11px] leading-4 text-rec-muted">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="w-[26px] h-[1.5px] bg-rec-body" />
              outbound
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="w-[26px] border-t-[1.5px] border-dashed border-rec-body" />
              writeback
            </span>
          </div>
        </div>
      </div>
      <p className="m-0 py-3.5 px-6 border-t border-rec-line text-[14px] leading-[21px] text-rec-body">
        For a Sweden-based mining equipment manufacturer, Salesforce stays the source of truth: its
        data is ingested and processed by the Databricks AI solution, and Salesforce handles the
        writeback. I own the Salesforce solution design and the
        integration, and lead the client conversations that shape it.
      </p>
    </Panel>
  );
}

/* ── Managed packages ─────────────────────────────────────────────── */

const svgProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const PACKAGE_ICONS = {
  payments: (
    <svg {...svgProps}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 10h19M6.5 15h4" />
    </svg>
  ),
  tax: (
    <svg {...svgProps}>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9.5 14.5l5-5" />
    </svg>
  ),
  shipping: (
    <svg {...svgProps}>
      <path d="M2.5 6.5h11v9.5h-11zM13.5 9.5h4l3.5 3.5v3h-7.5" />
      <circle cx="6.5" cy="17.5" r="1.6" />
      <circle cx="17" cy="17.5" r="1.6" />
    </svg>
  ),
  pricing: (
    <svg {...svgProps}>
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </svg>
  ),
};

function PackageRow({
  icon,
  name,
  tag,
  body,
  last,
  children,
}: {
  icon: ReactNode;
  name: string;
  tag: string;
  body: string;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-6 gap-y-4 py-5 px-6",
        !last && "border-b border-rec-line",
      )}
    >
      <div className="flex-[1_1_220px] min-w-0 flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-lg bg-rec-tint text-rec-tint-ink flex items-center justify-center"
          >
            {icon}
          </span>
          <h3 className="m-0 text-[17px] leading-[22px] font-bold">{name}</h3>
        </div>
        <Mono className="text-[11px] leading-4 text-rec-muted">{tag}</Mono>
        <p className="m-0 text-[14px] leading-[22px] text-rec-body">{body}</p>
      </div>
      <div
        aria-hidden="true"
        className="flex-[1.5_1_340px] min-w-0 text-[#15171A] bg-[#F3F5F7] rounded-[14px] p-3.5"
      >
        <div className="bg-white border border-[#E4E7EB] rounded-xl p-4 flex flex-col gap-3">{children}</div>
      </div>
    </div>
  );
}

const tealButton = "rounded-lg bg-[#0F766E] text-white text-[13px] font-semibold";

function Check({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-[5px]">
      <span className="w-4 h-4 rounded-full bg-[#DCFCE7] text-[#166534] text-[10px] flex items-center justify-center">
        ✓
      </span>
      {children}
    </span>
  );
}

const RECENT_QUOTES = [18, 24, 20, 28, 26, 32, 30, 34, 36, 40];

export function ManagedPackages() {
  return (
    <Panel id="packages">
      <PanelHeader
        title="Managed packages (4)"
        aside={
          <span className="text-[13px] leading-[18px] text-rec-muted">
            In-house products I designed, built and led before Celebal
          </span>
        }
      />

      <PackageRow
        icon={PACKAGE_ICONS.payments}
        name="Payments"
        tag="AUTHVIA"
        body="Card payments on quotes, orders and invoices, recorded back in Salesforce."
      >
        <div className="flex justify-between items-center gap-3">
          <span className="text-[14px] leading-5 font-bold">Order payment</span>
          <span className="text-[12px] leading-4 font-semibold py-[3px] px-2 rounded-md bg-[#DCFCE7] text-[#166534]">
            Paid
          </span>
        </div>
        <div className="flex flex-wrap justify-between items-end gap-x-4 gap-y-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-[12px] leading-4 text-[#5B616B]">Amount</span>
            <span className="text-[24px] leading-[30px] font-extrabold tracking-[-0.02em]">USD 12,480.00</span>
          </div>
          <span className={cn(tealButton, "h-[34px] px-3.5 leading-[34px]")}>Send payment link</span>
        </div>
        <div className="flex items-center gap-2 text-[12px] leading-4 font-medium">
          <Check>Link sent</Check>
          <span className="flex-[1_1_8px] h-[1.5px] bg-[#DDE1E6]" />
          <Check>Authorised</Check>
          <span className="flex-[1_1_8px] h-[1.5px] bg-[#DDE1E6]" />
          <Check>Recorded</Check>
        </div>
      </PackageRow>

      <PackageRow
        icon={PACKAGE_ICONS.tax}
        name="Tax"
        tag="AVALARA"
        body="Avalara tax on quotes and orders, so totals are right before they reach the customer."
      >
        <div className="flex justify-between items-center gap-3 -mb-0.5">
          <span className="text-[14px] leading-5 font-bold">Quote totals</span>
          <span className="font-rec-mono text-[11px] leading-4 py-0.5 px-1.5 rounded border border-[#DDE1E6] text-[#5B616B]">
            AVALARA
          </span>
        </div>
        <div className="flex justify-between gap-3 text-[13px] leading-[18px] -mb-0.5">
          <span className="text-[#5B616B]">Subtotal</span>
          <span className="tabular-nums">12,400.00</span>
        </div>
        <div className="flex justify-between gap-3 text-[13px] leading-[18px] -mb-0.5">
          <span className="text-[#5B616B]">Shipping</span>
          <span className="tabular-nums">320.00</span>
        </div>
        <div className="flex justify-between items-center gap-3 text-[13px] leading-[18px] -mb-0.5">
          <span className="inline-flex items-center gap-2 text-[#5B616B]">
            Tax · Florida
            <span className="text-[11px] leading-[14px] font-semibold py-0.5 px-1.5 rounded bg-[#E0F2F1] text-[#0F5F58]">
              calculated
            </span>
          </span>
          <span className="tabular-nums">763.20</span>
        </div>
        <div className="flex justify-between gap-3 pt-2.5 border-t border-[#E4E7EB] text-[15px] leading-5 font-extrabold">
          <span>Total (USD)</span>
          <span className="tabular-nums">13,483.20</span>
        </div>
      </PackageRow>

      <PackageRow
        icon={PACKAGE_ICONS.shipping}
        name="Shipping"
        tag="FEDEX · DHL · UPS"
        body="Compare carrier rates and ship orders without leaving Salesforce."
      >
        <div className="flex justify-between items-center gap-3 -mb-1">
          <span className="text-[14px] leading-5 font-bold">Choose a rate</span>
          <span className="text-[12px] leading-4 text-[#5B616B]">3 carriers</span>
        </div>
        {[
          { carrier: "FedEx", service: "Priority Overnight · 1 day", price: "86.20" },
          { carrier: "UPS", service: "2nd Day Air · 2 days", price: "54.10", selected: true },
          { carrier: "DHL", service: "Express · 2–3 days", price: "91.75" },
        ].map((rate) => (
          <div
            key={rate.carrier}
            className={cn(
              "flex items-center gap-2.5 py-[9px] px-3 rounded-lg text-[13px] leading-[18px] -mb-1",
              rate.selected ? "border-[1.5px] border-[#0F766E] bg-[#F0FAF9]" : "border border-[#E4E7EB]",
            )}
          >
            <span
              className={cn(
                "flex-[0_0_14px] w-3.5 h-3.5 rounded-full box-border",
                rate.selected ? "border-4 border-[#0F766E]" : "border-[1.5px] border-[#B8C0CA]",
              )}
            />
            <span className="flex-auto min-w-0">
              <b className="font-semibold">{rate.carrier}</b> {rate.service}
            </span>
            <span className="font-bold tabular-nums">{rate.price}</span>
          </div>
        ))}
        <span className={cn(tealButton, "self-start mt-1 h-8 px-3.5 leading-8")}>Create label</span>
      </PackageRow>

      <PackageRow
        icon={PACKAGE_ICONS.pricing}
        name="Dynamic pricing"
        tag="AI · AVIATION PARTS"
        body="AI-suggested prices for aviation parts, accepted or adjusted on the quote."
        last
      >
        <div className="flex justify-between items-center gap-3">
          <span className="text-[14px] leading-5 font-bold">Part PN-2231-A</span>
          <span className="text-[12px] leading-4 font-semibold py-[3px] px-2 rounded-md bg-[#E0F2F1] text-[#0F5F58]">
            AI suggestion
          </span>
        </div>
        <div className="flex flex-wrap items-end gap-x-7 gap-y-2">
          <div className="flex flex-col gap-0.5">
            <span className="text-[12px] leading-4 text-[#5B616B]">Current</span>
            <span className="text-[18px] leading-6 font-semibold text-[#5B616B] line-through">USD 3,280</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[12px] leading-4 text-[#5B616B]">Suggested</span>
            <span className="text-[24px] leading-[30px] font-extrabold tracking-[-0.02em] text-[#0F766E]">
              USD 3,480 <span className="text-[13px] font-semibold text-[#166534]">+6.1%</span>
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] leading-[14px] text-[#5B616B]">Recent quotes for this part</span>
          <div className="flex items-end gap-1 h-10">
            {RECENT_QUOTES.map((h, i) => (
              <span
                key={i}
                style={{ height: h }}
                className={cn(
                  "flex-[1_1_0] rounded-[3px]",
                  i === RECENT_QUOTES.length - 1 ? "bg-[#0F766E]" : "bg-[#CBD5E1]",
                )}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <span className={cn(tealButton, "h-8 px-3.5 leading-8")}>Apply price</span>
          <span className="h-8 px-3.5 rounded-lg border border-[#DDE1E6] text-[13px] font-semibold leading-8">
            Keep current
          </span>
        </div>
      </PackageRow>

      <p className="m-0 py-3 px-6 border-t border-rec-line bg-rec-subtle text-[12px] leading-[18px] text-rec-muted">
        Screens are drawn illustrations, not product screenshots.
      </p>
    </Panel>
  );
}

/* ── Client engagements ───────────────────────────────────────────── */

const CARD_STYLES: Record<
  EngagementVariant,
  { card: string; eyebrow: string; sector: string; body: string; arrow: string; steps: Record<FlowStep["kind"], string> }
> = {
  outline: {
    card: "bg-white border border-rec-line",
    eyebrow: "text-rec-muted",
    sector: "",
    body: "text-rec-body",
    arrow: "text-rec-accent",
    steps: {
      base: "py-1 px-2 bg-rec-chip",
      strong: "py-1 px-2 bg-rec-accent text-white",
      outline: "py-[3px] px-[7px] border border-rec-line-strong",
      dashed: "py-[3px] px-[7px] border border-dashed border-rec-line-strong",
    },
  },
  accent: {
    card: "bg-rec-accent text-white",
    eyebrow: "",
    sector: "",
    body: "",
    arrow: "",
    steps: {
      base: "py-1 px-2 bg-white/15",
      strong: "py-1 px-2 bg-white text-rec-ink",
      outline: "py-[3px] px-[7px] border border-white",
      dashed: "py-[3px] px-[7px] border border-dashed border-white",
    },
  },
  wash: {
    card: "bg-rec-wash text-rec-ink",
    eyebrow: "text-rec-body",
    sector: "text-rec-tint-ink",
    body: "text-rec-body",
    arrow: "text-rec-tint-ink",
    steps: {
      base: "py-1 px-2 bg-white",
      strong: "py-1 px-2 bg-rec-tint-ink text-white",
      outline: "py-[3px] px-[7px] border border-rec-tint-ink",
      dashed: "py-[3px] px-[7px] border border-dashed border-rec-tint-ink",
    },
  },
  dark: {
    card: "bg-rec-ink text-white",
    eyebrow: "text-[#9CA3AF]",
    sector: "text-rec-sky",
    body: "text-[#D1D5DB]",
    arrow: "text-rec-sky",
    steps: {
      base: "py-1 px-2 bg-white text-rec-ink",
      strong: "py-1 px-2 bg-rec-sky text-rec-tint-ink",
      outline: "py-[3px] px-[7px] border border-[#9CA3AF]",
      dashed: "py-[3px] px-[7px] border border-dashed border-[#9CA3AF]",
    },
  },
};

function EngagementCard({ e }: { e: Engagement }) {
  const s = CARD_STYLES[e.variant];
  return (
    <article className={cn("rounded-[14px] p-5 flex flex-col gap-2", s.card)}>
      <Mono className={cn("text-[11px] leading-4", s.eyebrow)}>{e.eyebrow}</Mono>
      <span className={cn("text-[30px] leading-[1.05] font-extrabold tracking-[-0.035em]", s.sector)}>
        {e.sector}
      </span>
      <h3 className="mt-1.5 mb-0 text-[15px] leading-[21px] font-bold">{e.title}</h3>
      <p className={cn("m-0 text-[13.5px] leading-[21px]", s.body)}>{e.body}</p>
      <div className="mt-auto pt-1.5 flex flex-wrap items-center gap-[5px] font-rec-mono text-[11px] leading-4">
        {e.flow.map((step, i) => (
          <span key={step.label} className="contents">
            {i > 0 && (
              <span aria-hidden="true" className={s.arrow}>
                →
              </span>
            )}
            <span className={cn("rounded-md", s.steps[step.kind])}>{step.label}</span>
          </span>
        ))}
      </div>
    </article>
  );
}

/** Colours for the two featured-card treatments: dark (past) and accent blue (current client). */
const FEATURED_STYLES = {
  dark: {
    card: "bg-rec-ink",
    eyebrow: "text-[#9CA3AF]",
    sector: "text-rec-sky",
    body: "text-[#D1D5DB]",
    panel: "bg-[#1F2937]",
    label: "text-[#9CA3AF]",
    arrow: "text-rec-sky",
    base: "bg-white text-rec-ink",
    strong: "bg-rec-sky text-rec-tint-ink",
    dashed: "border-[1.5px] border-dashed border-[#6B7280] text-white",
  },
  accent: {
    card: "bg-rec-accent",
    eyebrow: "text-rec-tint",
    sector: "text-white",
    body: "text-rec-tint",
    panel: "bg-[#1E40AF]",
    label: "text-rec-sky",
    arrow: "text-rec-sky",
    base: "bg-white text-rec-ink",
    strong: "bg-rec-sky text-rec-tint-ink",
    dashed: "border-[1.5px] border-dashed border-rec-sky text-white",
  },
} as const;

function FeaturedCard({ data, tone }: { data: FeaturedEngagementData; tone: keyof typeof FEATURED_STYLES }) {
  const s = FEATURED_STYLES[tone];
  return (
    <article
      className={cn(
        "rounded-[14px] text-white p-[clamp(18px,2.4vw,26px)] flex flex-wrap items-center gap-x-7 gap-y-5",
        s.card,
      )}
    >
      <div className="flex-[1_1_260px] min-w-0 flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Mono className={cn("text-[11px] leading-4", s.eyebrow)}>{data.eyebrow}</Mono>
          {data.current && (
            <span className="text-[11px] leading-4 font-semibold py-0.5 px-2 rounded-full bg-white text-rec-accent">
              Current
            </span>
          )}
        </div>
        <span className={cn("text-[44px] leading-none font-extrabold tracking-[-0.04em]", s.sector)}>
          {data.sector}
        </span>
        <h3 className="mt-1 mb-0 text-[17px] leading-6 font-bold">{data.title}</h3>
        <p className={cn("m-0 text-[14px] leading-[22px]", s.body)}>{data.body}</p>
      </div>
      <div className={cn("flex-[1_1_300px] min-w-0 rounded-[10px] p-4 flex flex-col gap-3.5", s.panel)}>
        {data.flows.map((flow) => (
          <div key={flow.label} className="flex flex-col gap-2">
            <Mono className={cn("text-[10px] leading-[14px]", s.label)}>{flow.label}</Mono>
            <div className="flex flex-wrap items-center gap-1.5 text-[13px] leading-[18px] font-semibold">
              {flow.steps.map((step, i) =>
                step.kind === "arrow" ? (
                  <span key={i} aria-hidden="true" className={s.arrow}>
                    {step.text}
                  </span>
                ) : (
                  <span key={i} className={cn("rounded-[7px] py-1.5 px-2.5", s[step.kind])}>
                    {step.text}
                  </span>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export function Engagements() {
  return (
    <Panel id="engagements">
      <PanelHeader
        title={`Client engagements (${ENGAGEMENTS.length + 2})`}
        aside={<span className="text-[13px] leading-[18px] text-rec-muted">Client names withheld · four continents</span>}
      />
      <div className="p-5 flex flex-col gap-3">
        <FeaturedCard data={CURRENT_ENGAGEMENT} tone="accent" />
        <FeaturedCard data={FEATURED_ENGAGEMENT} tone="dark" />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3">
          {ENGAGEMENTS.map((e) => (
            <EngagementCard key={e.eyebrow} e={e} />
          ))}
        </div>
      </div>
    </Panel>
  );
}
