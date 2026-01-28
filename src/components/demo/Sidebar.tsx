"use client";
import { useStore } from "@/store/useStore";
import { subjects, worlds } from "@/data/mock";
import { motion } from "framer-motion";
import InvestorBadge from "../shared/InvestorBadge";

export default function Sidebar() {
  const { subject, topic, world, setSubject, setTopic, setWorld, resetAttempts, setKnowledgeChecked } = useStore();

  const currentSubject = subjects.find((s) => s.id === subject) || subjects[0];

  return (
    <aside className="flex w-64 shrink-0 flex-col gap-6 border-r border-white/5 bg-surface p-5">
      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/30">Subject</label>
        <div className="flex gap-2">
          {subjects.map((s) => (
            <button
              key={s.id}
              onClick={() => { setSubject(s.id); setTopic(s.topics[0].id); resetAttempts(); setKnowledgeChecked(false); }}
              className={`flex-1 rounded-lg py-2 text-xs font-medium transition-all ${
                subject === s.id
                  ? "bg-accent-purple/20 text-accent-neon ring-1 ring-accent-purple/40"
                  : "bg-white/5 text-white/40 hover:bg-white/10"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/30">Topic</label>
        <div className="flex flex-col gap-1.5">
          {currentSubject.topics.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTopic(t.id); resetAttempts(); setKnowledgeChecked(false); }}
              className={`rounded-lg px-3 py-2 text-left text-xs transition-all ${
                topic === t.id
                  ? "bg-accent-blue/20 text-accent-blue ring-1 ring-accent-blue/30"
                  : "bg-white/5 text-white/40 hover:bg-white/10"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/30">World / Theme</label>
        <div className="flex flex-col gap-1.5">
          {worlds.map((w) => (
            <motion.button
              key={w.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => { setWorld(w.id); resetAttempts(); }}
              className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs transition-all ${
                world === w.id
                  ? "bg-accent-cyan/15 text-accent-cyan ring-1 ring-accent-cyan/30"
                  : "bg-white/5 text-white/40 hover:bg-white/10"
              }`}
            >
              <span className="text-base">{w.icon}</span> {w.name}
            </motion.button>
          ))}
        </div>
      </div>

      <InvestorBadge text="Each student's world selection feeds engagement analytics, improving retention by 3x over traditional tests." />
    </aside>
  );
}
