
"use client";

import { useState } from "react";
import {
  ChevronDown,
  Search,
  Users,
  Target,
  Network,
  Layers3,
  Database,
  LayoutDashboard,
  Smartphone,
  Monitor,
  Code2,
  Server,
  Check,
  ShieldCheck,
  Gauge,
  Rocket,
  Globe,
  LockKeyhole,
  FileCheck2,
  ArrowRight,
} from "lucide-react";

type StepId = "01" | "02" | "03" | "04" | "05" | "06";

type Step = {
  num: StepId;
  title: string;
  text: string;
  tags: readonly string[];
};

const steps: readonly Step[] = [
  {
    num: "01",
    title: "Discovery",
    text: "Understand business objectives, target audience, project requirements and challenges before defining the right solution.",
    tags: ["goals", "research", "audit"],
  },
  {
    num: "02",
    title: "Planning",
    text: "Define project scope, features, technical architecture, database structure and the technology stack.",
    tags: ["sitemap", "architecture", "roadmap"],
  },
  {
    num: "03",
    title: "Structure & Design",
    text: "Transform requirements into intuitive wireframes, user interfaces and responsive experiences for every screen size.",
    tags: ["wireframes", "ui/ux", "responsive"],
  },
  {
    num: "04",
    title: "Development",
    text: "Build the frontend, backend, database and integrations with clean, maintainable and scalable code.",
    tags: ["next.js", "typescript", "api"],
  },
  {
    num: "05",
    title: "Testing",
    text: "Validate functionality, responsiveness, browser compatibility, performance and security before release.",
    tags: ["qa", "performance", "security"],
  },
  {
    num: "06",
    title: "Deployment",
    text: "Launch the project, configure production infrastructure, verify everything and deliver the final solution.",
    tags: ["deployment", "ssl", "handover"],
  },
];

function StepIllustration({ step }: { step: Step }) {
  return (
    <div
      key={step.num}
      className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A2538] p-4 shadow-2xl sm:p-6 lg:p-8"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[#FE9237]/10 blur-[80px]"
      />

      <div className="relative mx-auto w-full max-w-[390px]">
        {/* Browser window */}
        <div className="overflow-hidden rounded-xl border border-white/15 bg-[#081F30] shadow-xl">
          {/* Browser header */}
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="size-2.5 rounded-full bg-[#FE9237]" />
            <span className="size-2.5 rounded-full bg-white/25" />
            <span className="size-2.5 rounded-full bg-white/25" />

            <span className="ml-auto font-mono text-[10px] tracking-wider text-[#FE9237] sm:text-xs">
              STEP {step.num} / 06
            </span>
          </div>

          {/* Dynamic illustration content */}
          <div
            key={step.num}
            className="min-h-[250px] p-4 sm:min-h-[280px] sm:p-6 animate-in fade-in duration-300"
          >
            {/* STEP 01: DISCOVERY */}
            {step.num === "01" && (
              <div className="space-y-5">
                <div>
                  <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-white">
                    <Search className="size-4 text-[#FE9237]" />
                    Project Discovery
                  </div>
                  <p className="text-xs text-white/40">
                    Understanding your business
                  </p>
                </div>

                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs text-white/70">
                      Project objectives
                    </span>
                    <Target className="size-4 text-[#FE9237]" />
                  </div>

                  <div className="space-y-2">
                    <div className="h-2 w-4/5 rounded-full bg-[#FE9237]/70" />
                    <div className="h-2 w-full rounded-full bg-white/10" />
                    <div className="h-2 w-3/5 rounded-full bg-white/10" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Goals", icon: Target },
                    { label: "Audience", icon: Users },
                    { label: "Research", icon: Search },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="flex flex-col items-center gap-2 rounded-lg border border-[#FE9237]/30 bg-[#FE9237]/[0.06] p-3"
                      >
                        <Icon className="size-5 text-[#FE9237]" />
                        <span className="text-[10px] text-white/70 sm:text-xs">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-white/10 p-3">
                  <Check className="size-4 text-[#FE9237]" />
                  <span className="text-xs text-white/70">
                    Requirements identified
                  </span>
                </div>
              </div>
            )}

            {/* STEP 02: PLANNING */}
            {step.num === "02" && (
              <div className="space-y-5">
                <div className="text-center">
                  <Network className="mx-auto mb-2 size-7 text-[#FE9237]" />
                  <p className="text-sm font-semibold text-white">
                    System Architecture
                  </p>
                  <p className="mt-1 text-xs text-white/40">
                    Planning the complete solution
                  </p>
                </div>

                <div className="flex flex-col items-center">
                  <div className="rounded-lg border border-[#FE9237]/50 bg-[#FE9237]/10 px-5 py-2 text-xs text-[#FE9237]">
                    Project Architecture
                  </div>

                  <div className="h-6 w-px bg-[#FE9237]/50" />
                  <div className="h-px w-4/5 bg-white/20" />

                  <div className="grid w-full grid-cols-3 gap-2">
                    {[
                      { name: "Frontend", icon: LayoutDashboard },
                      { name: "Backend", icon: Server },
                      { name: "Database", icon: Database },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.name}
                          className="flex flex-col items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] p-3"
                        >
                          <Icon className="size-5 text-[#FE9237]" />
                          <span className="text-[10px] text-white/70">
                            {item.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2">
                  <span className="text-xs text-white/60">
                    Technical specification
                  </span>
                  <span className="font-mono text-[10px] text-[#FE9237]">
                    READY
                  </span>
                </div>
              </div>
            )}

            {/* STEP 03: STRUCTURE & DESIGN */}
            {step.num === "03" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      UI / UX Design
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      Responsive interface preview
                    </p>
                  </div>
                  <Layers3 className="size-6 text-[#FE9237]" />
                </div>

                {/* Desktop wireframe */}
                <div className="rounded-lg border border-[#FE9237]/30 bg-white/[0.03] p-3">
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                    <div className="h-2 w-14 rounded-full bg-[#FE9237]/80" />
                    <div className="flex gap-2">
                      <div className="h-2 w-6 rounded-full bg-white/20" />
                      <div className="h-2 w-6 rounded-full bg-white/20" />
                      <div className="h-2 w-6 rounded-full bg-white/20" />
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    <div className="col-span-2 space-y-2 rounded border border-white/10 p-2">
                      <div className="h-2 w-full rounded bg-[#FE9237]/60" />
                      <div className="h-1.5 w-4/5 rounded bg-white/20" />
                      <div className="h-1.5 w-full rounded bg-white/20" />
                      <div className="h-1.5 w-3/5 rounded bg-white/20" />
                    </div>

                    <div className="col-span-3 space-y-2">
                      <div className="h-14 rounded border border-white/10 bg-[#FE9237]/10" />
                      <div className="grid grid-cols-2 gap-2">
                        <div className="h-9 rounded border border-white/10" />
                        <div className="h-9 rounded border border-white/10" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Device previews */}
                <div className="flex items-center justify-center gap-8">
                  <div className="flex items-center gap-2">
                    <Smartphone className="size-5 text-[#FE9237]" />
                    <span className="text-xs text-white/60">
                      Mobile
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Monitor className="size-5 text-[#FE9237]" />
                    <span className="text-xs text-white/60">
                      Desktop
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 04: DEVELOPMENT */}
            {step.num === "04" && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Code2 className="size-5 text-[#FE9237]" />
                    Development Environment
                  </div>
                  <p className="mt-1 text-xs text-white/40">
                    Turning designs into working software
                  </p>
                </div>

                {/* Code editor */}
                <div className="overflow-hidden rounded-lg border border-white/10 bg-[#061824]">
                  <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
                    <Code2 className="size-3.5 text-[#FE9237]" />
                    <span className="font-mono text-[10px] text-white/60">
                      application.tsx
                    </span>
                  </div>

                  <div className="space-y-3 p-4 font-mono text-[10px] sm:text-xs">
                    <div className="flex gap-3">
                      <span className="text-white/25">01</span>
                      <span className="text-[#FE9237]">
                        import React
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-white/25">02</span>
                      <span className="text-sky-300">
                        const Application = () =&gt;
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-white/25">03</span>
                      <span className="text-white/70">
                        return ( ... )
                      </span>
                    </div>

                    <div className="flex gap-3">
                      <span className="text-white/25">04</span>
                      <span className="text-emerald-400">
                        {/* Clean & scalable code */}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Development stack */}
                <div className="grid grid-cols-3 gap-2">
                  {["Frontend", "Backend", "Database"].map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-[#FE9237]/25 bg-[#FE9237]/[0.05] p-2 text-center"
                    >
                      <Check className="mx-auto mb-1 size-4 text-[#FE9237]" />
                      <span className="text-[10px] text-white/70">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 05: TESTING */}
            {step.num === "05" && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="size-7 text-[#FE9237]" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Quality Assurance
                    </p>
                    <p className="text-xs text-white/40">
                      Testing before production
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: "Functionality",
                      detail: "Features and interactions",
                    },
                    {
                      label: "Responsiveness",
                      detail: "Mobile, tablet and desktop",
                    },
                    {
                      label: "Performance",
                      detail: "Loading and optimization",
                    },
                    {
                      label: "Security",
                      detail: "Validation and protection",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div>
                        <p className="text-xs font-medium text-white/90">
                          {item.label}
                        </p>
                        <p className="mt-1 text-[10px] text-white/40">
                          {item.detail}
                        </p>
                      </div>

                      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-400/10">
                        <Check className="size-4 text-emerald-400" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 rounded-lg border border-[#FE9237]/25 bg-[#FE9237]/[0.05] p-3">
                  <Gauge className="size-5 text-[#FE9237]" />
                  <span className="text-xs text-white/70">
                    Quality checks completed
                  </span>
                </div>
              </div>
            )}

            {/* STEP 06: DEPLOYMENT */}
            {step.num === "06" && (
              <div className="flex min-h-[250px] flex-col items-center justify-center space-y-5 text-center">
                <div className="relative flex size-20 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10">
                  <Rocket className="size-9 text-emerald-400" />
                  <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-emerald-400 text-[#081F30]">
                    <Check className="size-4" />
                  </span>
                </div>

                <div>
                  <p className="text-lg font-bold text-white">
                    Production Live!
                  </p>
                  <p className="mt-2 text-xs text-white/50">
                    Your project is ready for the world.
                  </p>
                </div>

                <div className="w-full space-y-2">
                  {[
                    { label: "Website deployed", icon: Globe },
                    { label: "SSL certificate active", icon: LockKeyhole },
                    { label: "Project handover", icon: FileCheck2 },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5"
                      >
                        <Icon className="size-4 text-emerald-400" />
                        <span className="text-xs text-white/70">
                          {item.label}
                        </span>
                        <Check className="ml-auto size-4 text-emerald-400" />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Illustration footer */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] tracking-widest text-white/40">
            PROCESS / {step.num}
          </span>

          <span className="flex items-center gap-2 text-[10px] text-[#FE9237]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#FE9237]" />
            LIVE PREVIEW
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState<number>(3);

const currentStep: Step = steps[activeIndex] ?? steps[0]!;
  const selectStep = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-[#061F3B] py-16 sm:py-20 lg:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 size-96 rounded-full bg-[#FE9237]/[0.05] blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FE9237]/30 bg-[#FE9237]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FE9237]">
            <span className="size-1.5 rounded-full bg-[#FE9237]" />
            My Approach
          </span>

          <h2
            id="process-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            From First Conversation to{" "}
            <span className="text-[#FE9237]">Final Launch.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
            A structured and transparent process that turns your ideas into
            reliable, scalable digital solutions.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_0.95fr] lg:gap-12 xl:gap-16">
          {/* LEFT: Progress + Dynamic illustration */}
          <div className="min-w-0 lg:sticky lg:top-24">
            {/* Step counter */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                Project Progress
              </span>

              <span
                aria-live="polite"
                className="font-mono text-xs font-semibold text-[#FE9237]"
              >
                STEP {currentStep.num} / 06
              </span>
            </div>

            {/* Interactive progress segments */}
            <div
              role="group"
              aria-label="Select a project process step"
              className="mb-7 grid grid-cols-6 gap-2"
            >
              {steps.map((step, index) => {
                const isActive = index === activeIndex;
                const isCompleted = index < activeIndex;

                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => selectStep(index)}
                    aria-label={`Select step ${step.num}: ${step.title}`}
                    aria-pressed={isActive}
                    title={`${step.num} - ${step.title}`}
                    className={`group relative h-2 rounded-full outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#FE9237] focus-visible:ring-offset-4 focus-visible:ring-offset-[#061F3B] ${
                      isActive
                        ? "bg-[#FE9237] shadow-[0_0_14px_rgba(254,146,55,0.65)]"
                        : isCompleted
                          ? "bg-[#FE9237]/60"
                          : "bg-white/15 hover:bg-white/35"
                    }`}
                  >
                    <span className="sr-only">
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic illustration */}
            <div aria-live="polite" aria-atomic="true">
              <StepIllustration step={currentStep} />
            </div>

            {/* Current step description */}
            <div className="mt-6 flex items-start gap-3">
              <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#FE9237]/30 bg-[#FE9237]/10 font-mono text-xs font-bold text-[#FE9237]">
                {currentStep.num}
              </div>

              <div>
                <h3 className="text-base font-semibold text-white">
                  {currentStep.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-white/55">
                  {currentStep.text}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive accordion */}
          <div className="min-w-0 space-y-3">
            {steps.map((step, index) => {
              const isOpen = index === activeIndex;

              return (
                <div
                  key={step.num}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#FE9237]/50 bg-[#0D2C42] shadow-[0_0_25px_rgba(254,146,55,0.10)]"
                      : "border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                >
                  {/* Accordion trigger */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`process-content-${step.num}`}
                    onClick={() => selectStep(index)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FE9237] sm:px-6"
                  >
                    <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                      <span
                        className={`shrink-0 font-mono text-sm font-bold transition-colors sm:text-base ${
                          isOpen ? "text-[#FE9237]" : "text-white/35"
                        }`}
                      >
                        {step.num}
                      </span>

                      <span
                        className={`text-base font-semibold transition-colors sm:text-lg ${
                          isOpen ? "text-white" : "text-white/70"
                        }`}
                      >
                        {step.title}
                      </span>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 text-[#FE9237]"
                          : "text-white/40"
                      }`}
                    />
                  </button>

                  {/* Accordion content */}
                  <div
                    id={`process-content-${step.num}`}
                    hidden={!isOpen}
                    className="px-4 pb-5 sm:px-6"
                  >
                    <div className="border-t border-white/10 pt-4 pl-0 sm:pl-10">
                      <p className="text-sm leading-7 text-white/60">
                        {step.text}
                      </p>

                      {/* Step tags */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#FE9237]/20 bg-[#FE9237]/[0.06] px-3 py-1.5 font-mono text-[10px] text-[#FE9237] sm:text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Active step indicator */}
                      <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#FE9237]">
                        <span>Currently viewing this stage</span>
                        <ArrowRight className="size-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
