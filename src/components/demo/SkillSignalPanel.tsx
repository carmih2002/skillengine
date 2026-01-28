"use client";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";
import InvestorBadge from "../shared/InvestorBadge";

export default function SkillSignalPanel() {
  const { skillSignal, attempts } = useStore();

  if (!skillSignal) return null;

  const signalData = [
    { name: "Model\nAccuracy", value: Math.round(skillSignal.modelAccuracy * 100), color: "#3b82f6" },
    { name: "Iteration\nQuality", value: Math.round(skillSignal.iterationQuality * 100), color: "#8b5cf6" },
    { name: "Physics\nUnderstanding", value: Math.round(skillSignal.physicsUnderstanding * 100), color: "#06b6d4" },
  ];

  const errorData = attempts.map((a, i) => ({
    name: `Attempt ${i + 1}`,
    error: parseFloat(a.errorDist.toFixed(2)),
  }));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-accent-purple/20 bg-surface-light p-5"
      >
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent-neon/70">
          Skill Signal
        </h3>

        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={signalData} barCategoryGap="30%">
              <XAxis
                dataKey="name"
                tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis domain={[0, 100]} hide />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {signalData.map((d, i) => (
                  <Cell key={i} fill={d.color} fillOpacity={0.7} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Error between attempts */}
        {errorData.length >= 2 && (
          <div className="mt-4">
            <p className="mb-2 text-xs text-white/30">Error distance by attempt</p>
            <div className="flex items-end gap-4">
              {errorData.map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div
                    className="w-10 rounded-t bg-accent-purple/40"
                    style={{ height: `${Math.min(d.error * 30, 60)}px` }}
                  />
                  <span className="text-[10px] text-white/30">{d.name}</span>
                  <span className="text-xs font-mono text-white/50">{d.error}m</span>
                </div>
              ))}
              {errorData.length >= 2 && (
                <div className="ml-2 text-xs">
                  {errorData[1].error < errorData[0].error ? (
                    <span className="text-green-400">Improved!</span>
                  ) : (
                    <span className="text-red-400">Regressed</span>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        <InvestorBadge text="Skill Signal replaces grades with multi-dimensional assessment. Teachers see exactly WHERE a student struggles, not just IF they failed." />
      </motion.div>
    </AnimatePresence>
  );
}
