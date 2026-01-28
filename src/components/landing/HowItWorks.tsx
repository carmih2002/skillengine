"use client";
import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Knowledge Check", desc: "Quick self-assessment reveals what the student knows.", icon: "🧠" },
  { num: "02", title: "AI Calibrates", desc: "Mock AI adapts difficulty, hints, and scenario complexity.", icon: "🤖" },
  { num: "03", title: "Solve & Simulate", desc: "Student sets physics parameters and watches the result live.", icon: "🚀" },
  { num: "04", title: "Skill Signal", desc: "Multi-dimensional profile replaces a single grade.", icon: "📈" },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="mb-16 text-center text-3xl font-bold">How It Works</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <motion.div
            key={s.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="text-center"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-light text-2xl">
              {s.icon}
            </div>
            <div className="mb-1 text-xs font-bold text-accent-purple">{s.num}</div>
            <h3 className="mb-2 font-semibold">{s.title}</h3>
            <p className="text-sm text-white/40">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
