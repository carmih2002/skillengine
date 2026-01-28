"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mockStudents, skillLabels } from "@/data/mock";
import InvestorBadge from "../shared/InvestorBadge";
import StudentDetail from "./StudentDetail";

export default function StudentTable() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = mockStudents.find((s) => s.id === selectedId);

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-white/5 bg-surface-light">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/5 text-xs uppercase tracking-wider text-white/30">
              <th className="px-5 py-4">Student</th>
              <th className="px-5 py-4">Skills Overview</th>
              <th className="px-5 py-4">Attempts</th>
              <th className="px-5 py-4">Improvement</th>
              <th className="px-5 py-4">Cheat Resistance</th>
            </tr>
          </thead>
          <tbody>
            {mockStudents.map((s, i) => (
              <motion.tr
                key={s.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setSelectedId(selectedId === s.id ? null : s.id)}
                className="cursor-pointer border-b border-white/5 transition-colors hover:bg-white/5"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-purple/20 text-xs font-bold text-accent-neon">
                      {s.avatar}
                    </div>
                    <div>
                      <div className="font-medium">{s.name}</div>
                      <div className="text-xs text-white/30">{s.hobby}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-1">
                    {Object.entries(s.skills).map(([key, val]) => (
                      <div
                        key={key}
                        title={`${skillLabels[key]}: ${Math.round(val * 100)}%`}
                        className="h-2 w-8 rounded-full bg-white/10 overflow-hidden"
                      >
                        <div
                          className="h-full rounded-full bg-accent-purple/70"
                          style={{ width: `${val * 100}%` }}
                        />
                      </div>
                    ))}
                  </div>
                </td>
                <td className="px-5 py-4 text-white/60">{s.attempts.length}</td>
                <td className="px-5 py-4">
                  <span className={`text-xs font-semibold ${s.improvementRate > 30 ? "text-green-400" : "text-yellow-400"}`}>
                    +{s.improvementRate}%
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${s.cheatResistance > 90 ? "bg-green-500/70" : "bg-yellow-500/70"}`}
                        style={{ width: `${s.cheatResistance}%` }}
                      />
                    </div>
                    <span className="text-xs text-white/40">{s.cheatResistance}%</span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-6"
          >
            <StudentDetail student={selected} />
          </motion.div>
        )}
      </AnimatePresence>

      <InvestorBadge text="Cheat Resistance Score is computed from behavioral signals: time-to-answer, iteration patterns, and parameter reasoning — impossible to fake." />
    </div>
  );
}
