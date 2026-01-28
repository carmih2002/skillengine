"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/store/useStore";
import { subjects } from "@/data/mock";
import InvestorBadge from "../shared/InvestorBadge";

export default function KnowledgeCheck() {
  const { subject, topic, setSkillProfile, knowledgeChecked, setKnowledgeChecked, difficulty, hintsEnabled, epsilon } = useStore();
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const currentSubject = subjects.find((s) => s.id === subject);
  const currentTopic = currentSubject?.topics.find((t) => t.id === topic);
  const questions = currentTopic?.questions || [];

  const handleSubmit = () => {
    const profile: Record<string, boolean> = {};
    questions.forEach((q) => {
      profile[q.skill] = !!checked[q.id];
    });
    setSkillProfile(profile);
    setKnowledgeChecked(true);
  };

  return (
    <div className="rounded-2xl border border-white/5 bg-surface-light p-5">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">
        Knowledge Check
      </h3>

      <AnimatePresence mode="wait">
        {!knowledgeChecked ? (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="space-y-3">
              {questions.map((q) => (
                <label key={q.id} className="flex cursor-pointer items-start gap-3 rounded-lg bg-white/5 px-3 py-2.5 transition-colors hover:bg-white/10">
                  <input
                    type="checkbox"
                    checked={!!checked[q.id]}
                    onChange={(e) => setChecked({ ...checked, [q.id]: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-white/20 bg-transparent accent-accent-purple"
                  />
                  <span className="text-sm text-white/70">{q.text}</span>
                </label>
              ))}
            </div>
            <button
              onClick={handleSubmit}
              className="mt-4 w-full rounded-lg bg-accent-purple/20 py-2.5 text-sm font-medium text-accent-neon transition-colors hover:bg-accent-purple/30"
            >
              Analyze My Level
            </button>
          </motion.div>
        ) : (
          <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                <span className="text-xs text-white/40">Difficulty</span>
                <span className={`text-xs font-semibold ${
                  difficulty === "beginner" ? "text-green-400" : difficulty === "intermediate" ? "text-yellow-400" : "text-red-400"
                }`}>
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                <span className="text-xs text-white/40">Hints</span>
                <span className="text-xs text-white/70">{hintsEnabled ? "Enabled" : "Disabled"}</span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
                <span className="text-xs text-white/40">Tolerance (epsilon)</span>
                <span className="text-xs text-white/70">{epsilon.toFixed(2)} m</span>
              </div>
            </div>
            <button
              onClick={() => { setKnowledgeChecked(false); setChecked({}); }}
              className="mt-3 w-full rounded-lg bg-white/5 py-2 text-xs text-white/40 transition-colors hover:bg-white/10"
            >
              Retake
            </button>
            <InvestorBadge text="Mock AI adjusts difficulty in real-time. In production, a fine-tuned LLM will generate unique scenarios per student profile." />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
