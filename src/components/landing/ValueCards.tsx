"use client";
import { motion } from "framer-motion";

const cards = [
  {
    icon: "🛡️",
    title: "No More Cheatable Tests",
    desc: "Every student gets a unique simulation. Copying answers is impossible when the problem adapts in real-time.",
  },
  {
    icon: "🎯",
    title: "Adaptive Simulation",
    desc: "AI calibrates difficulty, hints, and parameters based on what the student actually knows.",
  },
  {
    icon: "📊",
    title: "Real Skill Signal",
    desc: "Instead of grades, get multi-dimensional skill profiles: accuracy, iteration, and conceptual understanding.",
  },
  {
    icon: "⚡",
    title: "Instant Feedback",
    desc: "Students see trajectories, errors, and targeted hints immediately — turning assessment into learning.",
  },
];

export default function ValueCards() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group rounded-2xl border border-white/5 bg-surface-light p-6 transition-colors hover:border-accent-purple/30 hover:bg-surface-lighter"
          >
            <div className="mb-4 text-3xl">{c.icon}</div>
            <h3 className="mb-2 text-lg font-semibold">{c.title}</h3>
            <p className="text-sm leading-relaxed text-white/45">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
