"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  FolderOpen,
  ImageIcon,
  Music2,
  Palette,
  PenLine,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Em from "@/components/ui/Em";
import ProgramsCta from "@/components/programs/ProgramsCta";
import TrialCTA from "@/components/sections/TrialCTA";
import { aiExplorers as data } from "@/data/aiExplorers";
import { CREAM, CREAM_2, INK, LINE, MONO, RED, TXT } from "@/lib/tokens";

const createIcons = {
  palette: Palette,
  book: BookOpen,
  music: Music2,
  folder: FolderOpen,
};

const learnIcons = {
  sparkles: Sparkles,
  image: ImageIcon,
  pen: PenLine,
  music: Music2,
  compass: Compass,
  shield: ShieldCheck,
};

export default function AIExplorersPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-x-clip pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12"
        style={{ backgroundColor: CREAM }}
      >
        <div className="relative mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-12">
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

            <div className="mb-5 flex flex-wrap gap-2">
              <span
                className="inline-flex rounded-full px-3 py-1 font-display text-[11px] font-medium text-white"
                style={{ backgroundColor: INK }}
              >
                Ages {data.agesShort}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border bg-white px-3 py-1 font-display text-[11px] font-medium text-ink"
                style={{ borderColor: LINE }}
              >
                <span style={{ color: RED }}>LIVE</span> online classes
              </span>
              <span
                className="inline-flex rounded-full border bg-white px-3 py-1 font-display text-[11px] font-medium text-ink"
                style={{ borderColor: LINE }}
              >
                {data.duration}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.1rem,6vw,4.2rem)] font-medium leading-[1.05] tracking-[-0.04em] text-ink">
              {data.headlineBefore} <Em>{data.headlineAccent}</Em>{" "}
              <span className="text-mute">{data.headlineAfter}</span>
            </h1>

            <p
              className="mt-5 max-w-lg text-[15px] leading-relaxed sm:text-[17px]"
              style={{ color: TXT }}
            >
              {data.lead}
            </p>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href="/#trial"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-[14px] font-medium text-white transition hover:brightness-110 sm:w-auto"
                style={{ backgroundColor: INK }}
              >
                Book a Free Trial Class
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
              <a
                href="#curriculum"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border bg-white px-5 py-3 font-display text-[14px] font-medium text-ink transition hover:border-black/20 sm:w-auto"
                style={{ borderColor: LINE }}
              >
                Explore the Curriculum
              </a>
            </div>
          </motion.div>

          {/* Zen Lab mock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="rounded-[1.75rem] bg-white p-5 shadow-[0_22px_50px_-28px_rgba(0,0,0,0.22)] sm:rounded-[2rem] sm:p-6"
          >
            <div
              className="mb-4 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.12em] text-mute"
              style={{ fontFamily: MONO }}
            >
              <span>The Zen Lab · AI Explorers</span>
              <span className="text-[#3F9B6A]">• Teacher-guided</span>
            </div>
            <div
              className="rounded-[1.15rem] px-4 py-3.5 text-[13px] leading-relaxed"
              style={{ backgroundColor: CREAM, color: TXT, fontFamily: MONO }}
            >
              Prompt: “A friendly robot painting a rainbow in a garden”
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {["#F2B5AF", "#B9D4CF", "#CBB9E4", "#DBC4A5"].map((c) => (
                <div
                  key={c}
                  className="aspect-square rounded-[0.9rem]"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <p
              className="mt-3 text-[10px] uppercase tracking-[0.1em] text-mute"
              style={{ fontFamily: MONO }}
            >
              Illustrative concept — not student work
            </p>
          </motion.div>
        </div>
      </section>

      {/* What is */}
      <section
        className="relative overflow-x-clip py-7 sm:py-9 lg:py-10"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-6 px-4 sm:gap-10 sm:px-8 lg:grid-cols-2 lg:items-start lg:gap-16 lg:px-12">
          <h2 className="font-display text-[clamp(1.75rem,4.5vw,3.2rem)] font-medium tracking-[-0.035em] text-ink">
            {data.whatIs.title} <Em>{data.whatIs.accent}</Em>
          </h2>
          <div>
            <p className="text-[15px] leading-relaxed sm:text-[17px]" style={{ color: TXT }}>
              {data.whatIs.p1}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed sm:text-[17px]" style={{ color: TXT }}>
              {data.whatIs.p2}
            </p>
          </div>
        </div>
      </section>

      {/* Create */}
      <section
        className="relative overflow-x-clip py-8 sm:py-10 lg:py-12"
        style={{ backgroundColor: CREAM_2 }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <h2 className="max-w-xl font-display text-[clamp(1.75rem,4.5vw,3.2rem)] font-medium tracking-[-0.035em] text-ink">
              {data.create.title} <Em>{data.create.accent}</Em>
            </h2>
            <p className="max-w-sm text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TXT }}>
              {data.create.lead}
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.create.items.map((item, i) => {
              const Icon = createIcons[item.icon] ?? Sparkles;
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div
                    className="flex aspect-[4/5] flex-col justify-between rounded-[1.5rem] p-4 sm:rounded-[1.75rem] sm:p-5"
                    style={{ backgroundColor: item.tint }}
                  >
                    <span className="inline-flex w-fit rounded-full bg-white/90 px-3 py-1 font-display text-[11px] font-medium text-ink">
                      {item.tag}
                    </span>
                    <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/70 text-ink">
                      <Icon size={28} strokeWidth={1.7} />
                    </span>
                    <span />
                  </div>
                  <h3 className="mt-3 font-display text-[1.05rem] font-medium tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed" style={{ color: TXT }}>
                    {item.body}
                  </p>
                </motion.li>
              );
            })}
          </ul>
          <p className="mt-5 text-[12px] text-mute sm:text-[13px]">{data.create.note}</p>
        </div>
      </section>

      {/* Learn / curriculum */}
      <section
        id="curriculum"
        className="relative scroll-mt-28 overflow-x-clip py-8 sm:py-10 lg:py-12"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <h2 className="max-w-xl font-display text-[clamp(1.75rem,4.5vw,3.2rem)] font-medium tracking-[-0.035em] text-ink">
              {data.learn.title} <Em>{data.learn.accent}</Em>
            </h2>
            <p className="max-w-sm text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TXT }}>
              {data.learn.lead}
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
            {data.learn.items.map((item, i) => {
              const Icon = learnIcons[item.icon] ?? Sparkles;
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="rounded-[1.5rem] bg-white p-5 sm:p-6"
                  style={{ border: `1px solid ${LINE}` }}
                >
                  <span
                    className="mb-10 grid h-11 w-11 place-items-center rounded-[0.9rem] text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <h3 className="font-display text-[1.1rem] font-medium tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed" style={{ color: TXT }}>
                    {item.body}
                  </p>
                </motion.li>
              );
            })}
          </ul>
          <p className="mt-5 text-[12px] text-mute sm:text-[13px]">{data.learn.toolsNote}</p>
        </div>
      </section>

      {/* Journey */}
      <section
        className="relative overflow-x-clip py-8 sm:py-10 lg:py-12"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <h2 className="max-w-xl font-display text-[clamp(1.75rem,4.5vw,3.2rem)] font-medium tracking-[-0.035em] text-ink">
              {data.journey.title} <Em>{data.journey.accent}</Em>
            </h2>
            <p className="max-w-sm text-[14px] leading-relaxed sm:text-[15px]" style={{ color: TXT }}>
              {data.journey.lead}
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 sm:gap-3.5">
            {data.journey.steps.map((step, i) => (
              <motion.li
                key={step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-[1.35rem] bg-white p-5"
                style={{ border: `1px solid ${LINE}` }}
              >
                <span
                  className="mb-8 grid h-8 w-8 place-items-center rounded-full font-display text-[13px] font-medium text-white"
                  style={{ backgroundColor: RED }}
                >
                  {i + 1}
                </span>
                <p className="font-display text-[14px] font-medium leading-snug tracking-[-0.02em] text-ink sm:text-[15px]">
                  {step}
                </p>
              </motion.li>
            ))}
          </ol>
          <p className="mt-5 text-[14px] sm:text-[15px]" style={{ color: TXT }}>
            {data.journey.finish}
          </p>
        </div>
      </section>

      {/* Safety */}
      <section
        className="relative overflow-x-clip py-8 sm:py-10 lg:py-12"
        style={{ backgroundColor: CREAM_2 }}
      >
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-12">
          <div>
            <p
              className="text-[11px] font-medium uppercase tracking-[0.14em]"
              style={{ color: RED, fontFamily: MONO }}
            >
              {data.safety.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,4.5vw,3.2rem)] font-medium tracking-[-0.035em] text-ink">
              {data.safety.title} <Em>{data.safety.accent}</Em>{" "}
              {data.safety.titleAfter}
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed" style={{ color: TXT }}>
              {data.safety.lead}
            </p>
          </div>

          <div
            className="rounded-[1.5rem] bg-white p-5 sm:rounded-[1.75rem] sm:p-6"
            style={{ border: `1px solid ${LINE}` }}
          >
            <ul>
              {data.safety.items.map((item, i) => (
                <li
                  key={item.title}
                  className={`flex gap-3 py-4 ${
                    i < data.safety.items.length - 1 ? "border-b" : ""
                  }`}
                  style={{ borderColor: "#d9d2c2" }}
                >
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#fbdcd9] text-ember">
                    <Check size={13} strokeWidth={2.8} />
                  </span>
                  <div>
                    <p className="font-display text-[15px] font-medium tracking-[-0.02em] text-ink">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed sm:text-[14px]" style={{ color: TXT }}>
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section
        className="relative overflow-x-clip py-8 sm:py-10"
        style={{ backgroundColor: CREAM }}
      >
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[1.75rem] bg-white px-6 py-10 text-center sm:rounded-[2.5rem] sm:px-10 sm:py-14"
            style={{ border: `1px solid ${LINE}` }}
          >
            <h2 className="mx-auto max-w-2xl font-display text-[clamp(1.6rem,4vw,2.75rem)] font-medium tracking-[-0.035em] text-ink">
              {data.cta.title} <Em>{data.cta.accent}</Em>
            </h2>
            <p
              className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed sm:text-[15px]"
              style={{ color: TXT }}
            >
              {data.cta.body}
            </p>
            <a
              href="/#trial"
              className="mt-7 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-[14px] font-medium text-white transition hover:brightness-110"
              style={{ backgroundColor: RED }}
            >
              Book a Free Trial Class
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </a>
          </motion.div>
        </div>
      </section>

      <ProgramsCta />
      <TrialCTA />
    </>
  );
}
