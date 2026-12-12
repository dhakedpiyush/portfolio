import type { ElementType } from "react";
import {
  BrainCircuit,
  Cloud,
  Code2,
  GitBranch,
  Link,
  Package,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const LINKS = {
  resume: "https://drive.google.com/file/d/13SHoIcjlGmyjYpNPZqtKhqQhmRiQWBIU/view?usp=sharing",
  linkedin: "https://linkedin.com/in/piyushdhaked",
  trailhead: "https://www.salesforce.com/trailblazer/piyushdhaked",
  email: "dhakedpiyush9291@gmail.com",
  verifyCerts: "https://sforce.co/verifycerts",
};

export const PROFILE_FACTS = [
  { label: "Company", value: "Celebal Technologies" },
  { label: "Based in", value: "Jaipur, India" },
  { label: "Experience", value: "4.5+ years on Salesforce" },
  { label: "Certified", value: "5 Salesforce credentials" },
];

export const CAREER_PATH = [
  { title: "Developer Intern", year: "2022" },
  { title: "Salesforce Developer", year: "2023" },
  { title: "Project Lead", year: "2024" },
  { title: "Developer L2 & Project Lead", year: "2025" },
];
export const CAREER_CURRENT = { title: "Sr. Developer & Consultant", year: "2026 · CURRENT" };

export const EXPERIENCE = [
  { date: "JUL 2026", title: "Joined Celebal Technologies", detail: "Sr. Salesforce Developer & Consultant", current: true },
  { date: "APR 2026", title: "Developer L2 & Project Lead", detail: "Metadologie · until Jul 2026" },
  { date: "DEC 2024", title: "Joined Metadologie", detail: "Developer & Project Lead · aviation MRO" },
  { date: "JUL 2023", title: "Salesforce Developer", detail: "Myridius × Aethereus · Pune" },
  { date: "JUL 2022", title: "Started as Developer Intern", detail: "Myridius × Aethereus · Remote" },
];

export const CERTIFICATIONS = [
  { name: "Platform Administrator", area: "Administration" },
  { name: "Platform Developer I", area: "Development" },
  { name: "Agentforce Specialist", area: "AI & agents" },
  { name: "AI Associate", area: "Artificial intelligence" },
  { name: "Platform Foundations", area: "Foundations" },
];

/* ── Client engagements ───────────────────────────────────────────── */

export type EngagementVariant = "outline" | "accent" | "wash" | "dark";
/** base = neutral chip, strong = filled highlight, outline/dashed = bordered. */
export type FlowStep = { label: string; kind: "base" | "strong" | "outline" | "dashed" };

export type Engagement = {
  eyebrow: string;
  sector: string;
  title: string;
  body: string;
  variant: EngagementVariant;
  flow: FlowStep[];
};

export type FeaturedFlow = { label: string; steps: { text: string; kind: "base" | "strong" | "dashed" | "arrow" }[] };

export type FeaturedEngagement = {
  eyebrow: string;
  sector: string;
  title: string;
  body: string;
  current?: boolean;
  flows: FeaturedFlow[];
};

/** Current Celebal client — shown first, in the accent colour. */
export const CURRENT_ENGAGEMENT: FeaturedEngagement = {
  eyebrow: "01 · SWEDEN · JUL 2026 — NOW",
  sector: "Mining",
  title: "Databricks-driven AI on Salesforce for a mining equipment manufacturer",
  body: "Salesforce stays the source of truth: its data is processed by a Databricks AI solution and the results are written back, alongside the integration with a very large enterprise system. I run the client meetings and requirement gathering, and own the Salesforce solution design.",
  current: true,
  flows: [
    {
      label: "FLOW A — AI PROCESSING",
      steps: [
        { text: "Salesforce records", kind: "base" },
        { text: "→", kind: "arrow" },
        { text: "Databricks AI", kind: "strong" },
        { text: "→", kind: "arrow" },
        { text: "AI responses", kind: "base" },
      ],
    },
    {
      label: "FLOW B — WRITEBACK",
      steps: [
        { text: "AI responses", kind: "base" },
        { text: "→", kind: "arrow" },
        { text: "Salesforce", kind: "strong" },
        { text: "⇄", kind: "arrow" },
        { text: "Enterprise system", kind: "dashed" },
      ],
    },
  ],
};

export const FEATURED_ENGAGEMENT: FeaturedEngagement = {
  flows: [
    {
      label: "FLOW A — PAYMENTS",
      steps: [
        { text: "Quote", kind: "base" },
        { text: "→", kind: "arrow" },
        { text: "AuthVia payment link", kind: "strong" },
        { text: "→", kind: "arrow" },
        { text: "Paid order", kind: "base" },
      ],
    },
    {
      label: "FLOW B — INTAKE",
      steps: [
        { text: "Web form", kind: "base" },
        { text: "→", kind: "arrow" },
        { text: "Salesforce", kind: "strong" },
        { text: "⇄", kind: "arrow" },
        { text: "Legacy systems", kind: "dashed" },
      ],
    },
  ],
  eyebrow: "02 · FLORIDA, U.S. · MAR 2025 — JUL 2026",
  sector: "Aviation",
  title: "Service Cloud and payments for an aircraft parts manufacturer",
  body: "Support moved onto Service Cloud end to end, AuthVia payments added to quotes and orders, and web forms connected to legacy systems.",
};

export const ENGAGEMENTS: Engagement[] = [
  {
    eyebrow: "03 · SEATTLE, U.S. · 2024 — 25",
    sector: "Aviation",
    title: "AI search on an aircraft parts storefront",
    body: "Experience Sites with AI-driven search, storefront improvements and higher test coverage.",
    variant: "outline",
    flow: [
      { label: "Search", kind: "base" },
      { label: "AI results", kind: "strong" },
      { label: "Product", kind: "base" },
    ],
  },
  {
    eyebrow: "04 · MIDDLE EAST · 2024",
    sector: "Travel",
    title: "Case management for a travel brand",
    body: "Service Cloud case management and support workflows, released through Copado.",
    variant: "accent",
    flow: [
      { label: "Email", kind: "outline" },
      { label: "Case", kind: "strong" },
      { label: "Support queue", kind: "outline" },
    ],
  },
  {
    eyebrow: "05 · UNITED STATES · 2023 — 24",
    sector: "Manufacturing",
    title: "Quote-to-CPQ migration",
    body: "Standard Quotes moved to CPQ for a corrosion prevention manufacturer — fields, flows, templates and products.",
    variant: "wash",
    flow: [
      { label: "Quote", kind: "dashed" },
      { label: "CPQ quote", kind: "strong" },
      { label: "Template", kind: "base" },
    ],
  },
  {
    eyebrow: "06 · INDIA · 2023",
    sector: "Education",
    title: "Admissions on Education Cloud",
    body: "A business-school application module in OmniStudio and LWC, with deferral and fee-payment flows.",
    variant: "dark",
    flow: [
      { label: "Application", kind: "base" },
      { label: "Fees", kind: "strong" },
      { label: "Razorpay", kind: "dashed" },
    ],
  },
  {
    eyebrow: "07 · UNITED STATES · 2023",
    sector: "Semiconductors",
    title: "Production-ready enhancements",
    body: "Feature work on tight deadlines, with test coverage raised for production.",
    variant: "outline",
    flow: [
      { label: "Request", kind: "base" },
      { label: "Apex/Flow", kind: "strong" },
      { label: "Release", kind: "base" },
    ],
  },
  {
    eyebrow: "08 · MAURITIUS · 2022",
    sector: "Banking",
    title: "A service console for a bank",
    body: "Email-to-Case and Web-to-Case, triggers, flows and approval processes.",
    variant: "wash",
    flow: [
      { label: "Email/Web", kind: "base" },
      { label: "Case", kind: "strong" },
      { label: "Console", kind: "base" },
    ],
  },
];

/* ── Technical expertise (carousel) ───────────────────────────────── */

export type SkillCategory = {
  id: string;
  label: string;
  icon: ElementType;
  skills: string[];
  /** "warm" renders in amber, for the non-technical category. */
  tone?: "warm";
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "development",
    label: "Development",
    icon: Code2,
    skills: [
      "Apex (Classes, Triggers)",
      "Async Apex (Batch, Queueable, Future)",
      "LWC",
      "Aura Components",
      "Visualforce",
      "SOQL & SOSL",
      "Platform Events",
      "OmniStudio",
    ],
  },
  {
    id: "ai-data",
    label: "AI & Data",
    icon: BrainCircuit,
    skills: ["Databricks", "Salesforce ↔ Databricks writeback", "Agentforce", "AI-driven search"],
  },
  {
    id: "clouds",
    label: "Salesforce Clouds",
    icon: Cloud,
    skills: [
      "Service Cloud",
      "Sales Cloud",
      "CPQ",
      "Education Cloud",
      "Manufacturing Cloud",
      "Experience Cloud",
    ],
  },
  {
    id: "integrations",
    label: "Integrations",
    icon: Link,
    skills: [
      "REST API",
      "SOAP API",
      "Named Credentials",
      "Connected Apps",
      "Postman",
      "Razorpay",
      "AuthVia Payments",
      "FedEx · DHL · UPS",
    ],
  },
  {
    id: "packages",
    label: "Managed Packages",
    icon: Package,
    skills: ["AvSight (Aviation MRO)", "AuthVia", "Accounting Seed", "Avalara Tax"],
  },
  {
    id: "admin",
    label: "Salesforce Admin",
    icon: ShieldCheck,
    skills: ["Data Security", "Flows", "Approval Processes", "Reports & Dashboards"],
  },
  {
    id: "devops",
    label: "DevOps",
    icon: GitBranch,
    skills: ["Git", "Copado"],
  },
  {
    id: "beyond",
    label: "Beyond Development",
    icon: Sparkles,
    tone: "warm",
    skills: [
      "Solution Design",
      "Client Communication",
      "Requirements Analysis",
      "Team Leadership",
      "Mentoring Interns",
      "Code Reviews",
      "Apex Best Practices",
      "Sprint Planning",
      "Technical Documentation",
    ],
  },
];
