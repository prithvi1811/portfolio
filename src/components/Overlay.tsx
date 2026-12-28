"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, MotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import CountUp from "./CountUp";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

const metrics = [
  { value: 20, suffix: "", label: "Carrier Integrations" },
  { value: 100, suffix: "K+", label: "Lots Onboarded" },
  { value: 1, suffix: "M+", label: "Inventory Units Added" },
  { value: 30, suffix: "%", label: "Top Customer Purchase Growth" },
];

function LabelTag({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-zinc-500 backdrop-blur-sm sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.2em]">
      {text}
    </div>
  );
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  const heroOpacity = useTransform(scrollYProgress, [0, 0.18, 0.28], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.28], [0, -80]);

  const [heroActive, setHeroActive] = useState(true);
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setHeroActive(latest < 0.15);
  });

  const secondOpacity = useTransform(
    scrollYProgress,
    [0.22, 0.32, 0.52, 0.62],
    [0, 1, 1, 0]
  );
  const secondY = useTransform(scrollYProgress, [0.22, 0.62], [80, -80]);

  const thirdOpacity = useTransform(
    scrollYProgress,
    [0.56, 0.66, 0.85, 0.95],
    [0, 1, 1, 0]
  );
  const thirdY = useTransform(scrollYProgress, [0.56, 0.95], [80, -40]);

  return (
    <div className="pointer-events-none fixed inset-0 z-20">
      <div className="relative h-full w-full">
        <motion.section
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 flex items-start justify-center px-6 pb-24 pt-16 sm:pt-20 md:items-center md:pb-0 md:pt-0"
        >
          <div className="pointer-events-auto mx-auto max-w-6xl text-center">
            <LabelTag text="B2B Marketplace · Seller Integrations · AI Products" />

            <h1 className="mt-4 text-5xl font-semibold tracking-tight text-zinc-900 sm:mt-6 sm:text-7xl">
              Prithvi Chauhan
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-zinc-600 sm:mt-6 sm:text-xl">
              I ship B2B marketplace platforms — leading seller integrations,
              AI-powered insights, and automation that scales global
              operations.
            </p>

            <div className="mx-auto mt-6 grid max-w-4xl grid-cols-2 gap-4 sm:mt-10 sm:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-sm backdrop-blur-md sm:p-5"
                >
                  <div className="text-2xl font-semibold text-zinc-900">
                    <CountUp to={metric.value} suffix={metric.suffix} active={heroActive} />
                  </div>
                  <div className="mt-1 text-sm text-zinc-500">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:mt-10">
              <Link
                href="/resume/Prithvi_Chauhan.pdf"
                target="_blank"
                className="inline-flex items-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-zinc-700"
              >
                Download Resume
              </Link>

              <a
                href="#try"
                className="inline-flex items-center rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100"
              >
                Try my AI demo
              </a>
            </div>
          </div>
        </motion.section>

        <motion.section
          style={{ opacity: secondOpacity, y: secondY }}
          className="absolute inset-0 flex items-center justify-center px-6 pb-24 md:pb-0"
        >
          <div className="mx-auto max-w-4xl text-center">
            <LabelTag text="Marketplace · Enterprise Integrations · International Scale" />

            <h2 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-6xl">
              Turning ambiguous problems into shipped, measurable features
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-600 sm:text-xl">
              From launching MAO 2.0 in the UK to automating bid-limit logic
              across UAE, Oman, and Bahrain — I own the full product
              lifecycle end-to-end.
            </p>
          </div>
        </motion.section>

        <motion.section
          style={{ opacity: thirdOpacity, y: thirdY }}
          className="absolute inset-0 flex items-center justify-center px-6 pb-24 md:pb-0"
        >
          <div className="mx-auto max-w-4xl text-center">
            <LabelTag text="LLMs · RAG · Vector Search · LangChain" />

            <h2 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-6xl">
              Building AI-native product systems with hands-on prototyping
              experience
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-600 sm:text-xl">
              Not just a PM who understands AI — I&apos;ve shipped
              machine-learning-driven features into Copart&apos;s production
              platform, and built a working RAG chatbot with Llama3,
              LangChain, and vector embeddings from scratch.
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
