"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { IphoneAppFolderShowcase } from "@/components/products/IphoneAppFolderShowcase";
import { sectionsConfig } from "@/config/sections";

type Tool = {
  id: string;
  name: string;
  category:
    | "Consumer Tools"
    | "Professional Tools"
    | "AI Agent Solutions"
    | "Wellness & Lifestyle";
  blurb: string;
  details: string;
  accent: string;
  badge: string;
  logoSrc?: string;
  /** Optional container bg when using logo image (default matches NailCalc) */
  logoBgClass?: string;
  /** Use "contain" for circular / non-square marks */
  logoFit?: "cover" | "contain";
  /** Show the "Download on the App Store" badge under the card */
  appStoreBadge?: boolean;
  /** App Store link; leave empty until the app is live (badge shows without a link) */
  appStoreUrl?: string;
  /** Show the "Get it on Google Play" badge next to the App Store badge */
  googlePlayBadge?: boolean;
  /** Google Play link; leave empty until the app is live (badge shows without a link) */
  googlePlayUrl?: string;
};

const TOOLS: Tool[] = [
  {
    id: "spinmeal",
    name: "SpinMeal",
    category: "Consumer Tools",
    blurb: "Randomly picks from customized choices when you can't decide what to eat.",
    details:
      "SpinMeal helps users decide what to eat in seconds.",
    accent: "from-[#B9EAFF] to-[#E8DDD1]",
    badge: "SM",
    logoSrc: "/logos/spinmeal-logo.png",
    logoBgClass: "bg-[#FDFBF8]",
    logoFit: "contain",
  },
  {
    id: "buycalc",
    name: "BuyCalc",
    category: "Consumer Tools",
    blurb: "Turns prices into time cost to support smarter personal spending.",
    details:
      "BuyCalc turns price, usage cycle, and utility into a simple value score. Designed to reduce impulse buying. ",
    accent: "from-[#E8DDD1] to-[#B9EAFF]",
    badge: "BC",
    logoSrc: "/logos/buycalc-logo.png",
    logoBgClass: "bg-white",
    logoFit: "contain",
  },
  {
    id: "voiceplan",
    name: "VoicePlan",
    category: "Consumer Tools",
    blurb:
      "Speak or type in your plan, AI will organize your calendars, to-dos.",
    details:
      "The less you structure, the better: use voice or text, and AI sorts what you mean into calendars, to-dos, shopping lists, and more.",
    accent: "from-[#DDEFFC] to-[#E8DDD1]",
    badge: "VP",
  },
  {
    id: "nailcalc",
    name: "NailCalc",
    category: "Professional Tools",
    blurb: "Service pricing, receipt generation, and income tracking for nail professionals.",
    details:
      "Generate receipts in seconds for your nail salon.",
    accent: "from-[#CFEFFE] to-[#F5F2ED]",
    badge: "NC",
    logoSrc: "/logos/nailcalc-logo.png",
  },
  {
    id: "lashcalc",
    name: "LashCalc",
    category: "Professional Tools",
    blurb: "Service pricing, receipt generation, and income tracking for lash technicians.",
    details:
      "Generate receipts in seconds for your lash salon.",
    accent: "from-[#F5F2ED] to-[#DDEFFC]",
    badge: "LC",
  },
  {
    id: "agent-custom-setup",
    name: "Custom Agent Setup Package",
    category: "AI Agent Solutions",
    blurb: "End-to-end setup package tailored to your tools, data, and business flow.",
    details:
      "We configure AI agent workflows around your stack and operating process, then deploy practical automations with clear guardrails.",
    accent: "from-[#DFF2FF] to-[#EFE6DA]",
    badge: "CP",
  },
  {
    id: "agent-output-templates",
    name: "Templates",
    category: "AI Agent Solutions",
    blurb: "Output templates designed for consistent, production-ready agent responses.",
    details:
      "A template library focused on AI agent outputs, including structured formats for reports, summaries, follow-ups, and operational handoffs.",
    accent: "from-[#E8DDD1] to-[#B9EAFF]",
    badge: "TP",
  },
  {
    id: "matchaclub",
    name: "MatchaClub",
    category: "Wellness & Lifestyle",
    blurb: "Check in every cup and discover matcha spots near you.",
    details:
      "MatchaClub is a social app for matcha lovers: log every cup, find matcha spots nearby, vote for your city's best matcha, and join the conversation in Clubbing.",
    accent: "from-[#DCEBC8] to-[#F5F2ED]",
    badge: "MC",
    logoSrc: "/logos/matchaclub-logo.png",
    logoBgClass: "bg-white",
    appStoreBadge: true,
    appStoreUrl: "",
    googlePlayBadge: true,
    googlePlayUrl: "",
  },
];

/** Shown as its own app on the iPhone home screen, first category, expanded by default */
const FEATURED_ID = "matchaclub";

function StoreBadge({
  src,
  alt,
  width,
  url,
}: {
  src: string;
  alt: string;
  width: number;
  url?: string;
}) {
  const badge = (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={40}
      unoptimized
      className="h-10 w-auto"
    />
  );

  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-[7px] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2"
    >
      {badge}
    </a>
  ) : (
    badge
  );
}

function StoreBadges({ tool }: { tool: Tool }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-black/[0.06] pt-4">
      {tool.appStoreBadge ? (
        <StoreBadge
          src="/badges/app-store-badge.svg"
          alt="Download on the App Store"
          width={120}
          url={tool.appStoreUrl}
        />
      ) : null}
      {tool.googlePlayBadge ? (
        <StoreBadge
          src="/badges/google-play-badge.png"
          alt="Get it on Google Play"
          width={134}
          url={tool.googlePlayUrl}
        />
      ) : null}
    </div>
  );
}

function AppLogo({
  badge,
  accent,
  logoSrc,
  name,
  logoBgClass,
  logoFit = "cover",
}: {
  badge: string;
  accent: string;
  logoSrc?: string;
  name: string;
  logoBgClass?: string;
  logoFit?: "cover" | "contain";
}) {
  if (logoSrc) {
    return (
      <div
        className={`grid h-12 w-12 place-items-center overflow-hidden rounded-2xl ring-1 ring-black/5 ${logoBgClass ?? "bg-[#967E6F]"}`}
      >
        <Image
          src={logoSrc}
          alt={`${name} logo`}
          width={48}
          height={48}
          className={
            logoFit === "contain"
              ? "h-full w-full object-contain p-0.5"
              : "h-full w-full object-cover"
          }
        />
      </div>
    );
  }

  return (
    <div
      className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${accent} text-xs font-semibold tracking-wide text-brand-primary ring-1 ring-black/5`}
      aria-hidden
    >
      {badge}
    </div>
  );
}

function ToolCard({
  tool,
  expanded,
  onToggle,
}: {
  tool: Tool;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.article
      layout
      id={`tool-${tool.id}`}
      className="scroll-mt-28 rounded-2xl border border-black/[0.08] bg-white/95 p-4 shadow-[0_6px_30px_rgba(150,126,111,0.08)] backdrop-blur"
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        aria-expanded={expanded}
      >
        <div className="flex items-start gap-3">
          <AppLogo
            badge={tool.badge}
            accent={tool.accent}
            logoSrc={tool.logoSrc}
            name={tool.name}
            logoBgClass={tool.logoBgClass}
            logoFit={tool.logoFit}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-brand-primary">
                {tool.name}
              </h3>
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-brand-primary/35">
                {expanded ? "Hide" : "Open"}
              </span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-brand-primary/60">
              {tool.blurb}
            </p>
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="mt-4 border-t border-black/[0.06] pt-4 text-sm leading-relaxed text-brand-primary/70">
              {tool.details}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {tool.appStoreBadge || tool.googlePlayBadge ? <StoreBadges tool={tool} /> : null}
    </motion.article>
  );
}

function CategorySection({
  title,
  items,
  expandedId,
  onToggle,
}: {
  title: Tool["category"];
  items: Tool[];
  expandedId: string | null;
  onToggle: (id: string) => void;
}) {
  const itemLabel =
    (title === "AI Agent Solutions" ? "solution" : "app") +
    (items.length === 1 ? "" : "s");

  return (
    <section className="rounded-[1.5rem] border border-black/[0.07] bg-brand-canvas/65 p-4 md:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary/55">
          {title}
        </h2>
        <span className="text-xs text-brand-primary/35">
          {items.length} {itemLabel}
        </span>
      </div>
      <div className="space-y-3">
        {items.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            expanded={expandedId === tool.id}
            onToggle={() => onToggle(tool.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default function ProductsPage() {
  const [expandedId, setExpandedId] = useState<string | null>(FEATURED_ID);

  const featured = TOOLS.find((t) => t.id === FEATURED_ID);
  const folderTools = useMemo(
    () => TOOLS.filter((t) => t.id !== FEATURED_ID),
    []
  );

  const openFeatured = () => {
    setExpandedId(FEATURED_ID);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(`tool-${FEATURED_ID}`)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  const consumer = useMemo(
    () => TOOLS.filter((t) => t.category === "Consumer Tools"),
    []
  );
  const professional = useMemo(
    () => TOOLS.filter((t) => t.category === "Professional Tools"),
    []
  );
  const aiAgents = useMemo(
    () => TOOLS.filter((t) => t.category === "AI Agent Solutions"),
    []
  );
  const wellness = useMemo(
    () => TOOLS.filter((t) => t.category === "Wellness & Lifestyle"),
    []
  );

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <main className="bg-white px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        {sectionsConfig.productsHeader && (
          <div className="mb-10 md:mb-12">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-brand-primary/40">
              Products
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-brand-primary md:text-6xl">
              Simple, smart tools for consumers and professionals.
            </h1>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-brand-secondary/55 bg-white/70 px-3 py-1.5 text-xs font-medium tracking-wide text-brand-primary/70">
              <span>B2C Mobile APP</span>
              <span aria-hidden>•</span>
              <span>B2B Systems</span>
              <span aria-hidden>•</span>
              <span>AI Agents</span>
            </div>
          </div>
        )}

        {sectionsConfig.productsAppShowcase && (
          <IphoneAppFolderShowcase
            tools={folderTools}
            featured={featured}
            onFeaturedTap={openFeatured}
          />
        )}

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sectionsConfig.productsWellnessLifestyle && (
            <CategorySection
              title="Wellness & Lifestyle"
              items={wellness}
              expandedId={expandedId}
              onToggle={toggle}
            />
          )}
          {sectionsConfig.productsConsumerTools && (
            <CategorySection
              title="Consumer Tools"
              items={consumer}
              expandedId={expandedId}
              onToggle={toggle}
            />
          )}
          {sectionsConfig.productsProfessionalTools && (
            <CategorySection
              title="Professional Tools"
              items={professional}
              expandedId={expandedId}
              onToggle={toggle}
            />
          )}
          {sectionsConfig.productsAiAgents && (
            <CategorySection
              title="AI Agent Solutions"
              items={aiAgents}
              expandedId={expandedId}
              onToggle={toggle}
            />
          )}
        </div>
      </div>
    </main>
  );
}
