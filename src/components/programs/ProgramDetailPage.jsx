"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock3,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";
import Em from "@/components/ui/Em";
import ProgramsCta from "@/components/programs/ProgramsCta";
import TrialCTA from "@/components/sections/TrialCTA";
import { getAllProgramDetails } from "@/data/programDetails";
import { CREAM, INK, LINE, TXT } from "@/lib/tokens";

const float = (delay = 0) => ({
  y: [0, -7, 0],
  transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut", delay },
});

export default function ProgramDetailPage({ program }) {
  const others = getAllProgramDetails().filter((p) => p.slug !== program.slug);

  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-x-clip pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12"
        style={{ backgroundColor: CREAM }}
      >
        <div className="relative mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="relative z-[1] max-w-xl"
          >
            <a
              href="/programs"
              className="mb-4 inline-flex min-h-[40px] items-center gap-1.5 font-display text-[13px] font-medium text-mute transition hover:text-ink"
            >
              <ArrowLeft size={14} strokeWidth={2.4} />
              All programs
            </a>

            <span
              className="inline-flex rounded-full px-3 py-1 font-display text-[10px] font-medium uppercase tracking-[0.14em] text-white"
              style={{ backgroundColor: program.colorAccent }}
            >
              {program.eyebrow}
            </span>

            <h1 className="mt-4 font-display text-[clamp(2rem,5.5vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.04em] text-ink">
              {program.headline} <Em>{program.headlineAccent}</Em>
            </h1>

            <p
              className="mt-4 max-w-md text-[14px] leading-relaxed sm:text-[15px]"
              style={{ color: TXT }}
            >
              {program.lead}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 font-display text-[12px] font-medium text-ink"
                style={{ borderColor: LINE }}
              >
                <Users size={13} strokeWidth={2.2} />
                {program.ages}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 font-display text-[12px] font-medium text-ink"
                style={{ borderColor: LINE }}
              >
                <Clock3 size={13} strokeWidth={2.2} />
                {program.duration}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1.5 font-display text-[12px] font-medium text-ink"
                style={{ borderColor: LINE }}
              >
                <Layers size={13} strokeWidth={2.2} />
                {program.format}
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href="/#trial"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-[14px] font-medium text-white transition hover:brightness-110 sm:w-auto"
                style={{ backgroundColor: INK }}
              >
                Request a trial class
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
              <a
                href="/consultation"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border bg-white px-5 py-3 font-display text-[14px] font-medium text-ink transition hover:border-black/20 sm:w-auto"
                style={{ borderColor: LINE }}
              >
                Schedule a consultation
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative mx-auto aspect-[5/4] w-full max-w-[420px] sm:max-w-[520px] lg:max-w-none"
          >
            <div
              className="absolute inset-[8%] rounded-[2rem] opacity-90"
              style={{ backgroundColor: program.tint }}
              aria-hidden
            />
            <Image
              src={program.image}
              alt={program.name}
              fill
              unoptimized
              priority
              className="relative z-[1] object-contain object-center drop-shadow-[0_22px_40px_rgba(0,0,0,0.14)]"
              sizes="(max-width: 1024px) 90vw, 520px"
            />
            <motion.span
              animate={float(0)}
              className="absolute right-3 top-6 z-[2] grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-md"
              style={{ color: program.colorAccent }}
            >
              <Sparkles size={18} strokeWidth={2.1} />
            </motion.span>
          </motion.div>
        </div>
      </section>

      {/* Outcomes */}
      <section
        className="relative overflow-x-clip py-7 sm:py-9"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-5 max-w-2xl">
            <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-mute">
              What they walk away with
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,4vw,2.35rem)] font-medium tracking-[-0.03em] text-ink">
              Clear outcomes, not vague <Em>promises.</Em>
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {program.outcomes.map((item, i) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-3 rounded-[1.25rem] border bg-white p-4 sm:p-5"
                style={{ borderColor: LINE }}
              >
                <span
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-white"
                  style={{ backgroundColor: program.colorAccent }}
                >
                  <Check size={14} strokeWidth={2.6} />
                </span>
                <p className="text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TXT }}>
                  {item}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Modules */}
      <section
        id="modules"
        className="relative scroll-mt-28 overflow-x-clip py-7 sm:py-9"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-6 max-w-2xl">
            <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-mute">
              Curriculum modules
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,4vw,2.35rem)] font-medium tracking-[-0.03em] text-ink">
              A path that builds week by <Em>week.</Em>
            </h2>
          </div>

          <ol className="space-y-3 sm:space-y-4">
            {program.modules.map((mod, i) => (
              <motion.li
                key={mod.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.04 }}
                className="grid grid-cols-[auto_1fr] gap-4 overflow-hidden rounded-[1.35rem] border p-4 sm:gap-5 sm:rounded-[1.5rem] sm:p-5 lg:grid-cols-[5.5rem_1fr]"
                style={{
                  backgroundColor: program.tint,
                  borderColor: `${program.colorAccent}33`,
                }}
              >
                <span
                  className="grid h-12 w-12 place-items-center rounded-2xl font-display text-[15px] font-medium text-white sm:h-14 sm:w-14 sm:text-[16px]"
                  style={{ backgroundColor: program.colorAccent }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(1.1rem,2.5vw,1.35rem)] font-medium tracking-[-0.03em] text-ink">
                    {mod.title}
                  </h3>
                  <p
                    className="mt-1.5 max-w-2xl text-[14px] leading-relaxed sm:text-[15px]"
                    style={{ color: TXT }}
                  >
                    {mod.body}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Loop + stack + who */}
      <section
        className="relative overflow-x-clip py-7 sm:py-9"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-4 px-4 sm:gap-5 sm:px-8 lg:grid-cols-2 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[1.5rem] border bg-white p-5 sm:p-6"
            style={{ borderColor: LINE }}
          >
            <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-mute">
              Learning loop
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.35rem,3vw,1.75rem)] font-medium tracking-[-0.03em] text-ink">
              How each class <Em>feels.</Em>
            </h2>
            <ol className="mt-5 space-y-3">
              {program.loop.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-[12px] font-medium text-white"
                    style={{ backgroundColor: program.colorAccent }}
                  >
                    {i + 1}
                  </span>
                  <p className="pt-0.5 text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TXT }}>
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </motion.div>

          <div className="flex flex-col gap-4 sm:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[1.5rem] border p-5 sm:p-6"
              style={{ backgroundColor: program.tint, borderColor: `${program.colorAccent}33` }}
            >
              <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-mute">
                Who it&apos;s for
              </p>
              <p className="mt-3 text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TXT }}>
                {program.whoFor}
              </p>
              <p className="mt-3 font-display text-[13px] font-medium text-ink">
                Focus: {program.focus}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[1.5rem] border bg-white p-5 sm:p-6"
              style={{ borderColor: LINE }}
            >
              <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-mute">
                Skills & tools
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {program.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full px-3 py-1.5 font-display text-[12px] font-medium text-white"
                    style={{ backgroundColor: program.colorAccent }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sample projects */}
      <section
        className="relative overflow-x-clip py-7 sm:py-9"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-5 max-w-2xl">
            <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-mute">
              Sample projects
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,4vw,2.35rem)] font-medium tracking-[-0.03em] text-ink">
              Things they can <Em>ship.</Em>
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {program.projects.map((project, i) => (
              <motion.li
                key={project.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-[1.35rem] border bg-white p-5"
                style={{ borderColor: LINE }}
              >
                <span
                  className="inline-flex rounded-full px-2.5 py-1 font-display text-[11px] font-medium text-white"
                  style={{ backgroundColor: program.colorAccent }}
                >
                  Project {i + 1}
                </span>
                <h3 className="mt-3 font-display text-[1.15rem] font-medium tracking-[-0.03em] text-ink">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed" style={{ color: TXT }}>
                  {project.blurb}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs */}
      <section
        className="relative overflow-x-clip py-7 sm:py-9"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-5 max-w-2xl">
            <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-mute">
              Good to know
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.5rem,4vw,2.35rem)] font-medium tracking-[-0.03em] text-ink">
              Common questions for this <Em>track.</Em>
            </h2>
          </div>
          <ul className="space-y-3">
            {program.faqs.map((faq) => (
              <li
                key={faq.q}
                className="rounded-[1.35rem] border bg-white p-5 sm:p-6"
                style={{ borderColor: LINE }}
              >
                <h3 className="font-display text-[1.05rem] font-medium tracking-[-0.02em] text-ink">
                  {faq.q}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TXT }}>
                  {faq.a}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other programs + next */}
      <section
        className="relative overflow-x-clip py-7 sm:py-9"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-mute">
                Keep exploring
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,4vw,2.2rem)] font-medium tracking-[-0.03em] text-ink">
                Other learning <Em>paths.</Em>
              </h2>
            </div>
            <a
              href={program.nextHref}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-display text-[14px] font-medium text-ink transition hover:text-ember"
            >
              {program.nextLabel}
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </a>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <a
                  href={p.href}
                  className="group flex h-full flex-col overflow-hidden rounded-[1.35rem] border p-4 transition hover:-translate-y-0.5"
                  style={{
                    backgroundColor: p.tint,
                    borderColor: LINE,
                  }}
                >
                  <span
                    className="inline-flex w-fit rounded-full px-2.5 py-1 font-display text-[11px] font-medium text-white"
                    style={{ backgroundColor: p.colorAccent }}
                  >
                    {p.ages}
                  </span>
                  <h3 className="mt-3 font-display text-[1.15rem] font-medium tracking-[-0.03em] text-ink">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-mute">
                    {p.tagline}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-ink transition group-hover:text-ember">
                    View program
                    <ArrowUpRight size={13} strokeWidth={2.4} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProgramsCta />
      <TrialCTA />
    </>
  );
}
