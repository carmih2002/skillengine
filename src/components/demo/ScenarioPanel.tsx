"use client";
import { useStore } from "@/store/useStore";
import { worlds } from "@/data/mock";
import { motion } from "framer-motion";

export default function ScenarioPanel() {
  const { world } = useStore();
  const w = worlds.find((x) => x.id === world) || worlds[0];

  return (
    <motion.div
      key={w.id}
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      className="rounded-2xl border border-white/5 bg-surface-light p-5"
    >
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/50">Scenario</h3>
      <div className="flex items-start gap-3">
        <span className="text-3xl">{w.icon}</span>
        <p className="text-sm leading-relaxed text-white/60">{w.scenarioText}</p>
      </div>
    </motion.div>
  );
}
