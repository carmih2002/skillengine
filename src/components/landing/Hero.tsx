"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 max-w-3xl"
      >
        <div className="mb-4 inline-block rounded-full border border-accent-purple/30 bg-accent-purple/10 px-4 py-1.5 text-xs font-medium text-accent-neon">
          The student&apos;s knowledge IS the game engine
        </div>

        <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
          Assessments that{" "}
          <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
            can&apos;t be cheated
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-white/50">
          SkillEngine transforms every test into a personalized simulation.
          Students prove understanding by solving real-world physics — not by memorizing answers.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/demo"
            className="rounded-xl bg-gradient-to-r from-accent-blue to-accent-purple px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent-purple/25 transition-transform hover:scale-105"
          >
            Start Demo
          </Link>
          <Link
            href="/teacher"
            className="rounded-xl border border-white/10 bg-white/5 px-8 py-3.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            Teacher View
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
