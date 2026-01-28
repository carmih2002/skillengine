"use client";
import { motion } from "framer-motion";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";
import { mockStudents, skillLabels } from "@/data/mock";
import InvestorBadge from "../shared/InvestorBadge";

const student = mockStudents[0]; // Demo uses first student

const radarData = Object.entries(student.skills).map(([key, val]) => ({
  skill: skillLabels[key] || key,
  value: Math.round(val * 100),
}));

const achievements = [
  { label: "First Perfect Shot", done: true },
  { label: "3 Topics Completed", done: false },
  { label: "Iteration Master", done: true },
  { label: "Physics Thinker", done: true },
  { label: "Function Mode Pro", done: false },
];

const skillGaps = Object.entries(student.skills)
  .filter(([, v]) => v < 0.7)
  .sort((a, b) => a[1] - b[1]);

const nextMissions = [
  {
    title: "Trigonometry Boost",
    desc: "Complete a horizontal throw scenario using sin/cos decomposition.",
    skill: "trigonometry",
    difficulty: "Medium",
  },
  {
    title: "Function Challenge",
    desc: "Solve a projectile problem using Function Mode only — no sliders.",
    skill: "functions",
    difficulty: "Hard",
  },
  {
    title: "Zero-Gravity Lab",
    desc: "Explore how changing g affects trajectories on different planets.",
    skill: "gravity",
    difficulty: "Easy",
  },
];

export default function StudentProfile() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-5"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-purple/20 text-xl font-bold text-accent-neon">
          {student.avatar}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{student.name}</h1>
          <p className="text-white/40">Loves {student.hobby} · Improvement rate +{student.improvementRate}%</p>
        </div>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Skills Radar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-white/5 bg-surface-light p-5 lg:col-span-1"
        >
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Skill Map</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} />
                <Radar dataKey="value" fill="#8b5cf6" fillOpacity={0.3} stroke="#a78bfa" strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-white/5 bg-surface-light p-5 lg:col-span-1"
        >
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/30">Achievements</h3>
          <div className="space-y-2.5">
            {achievements.map((a) => (
              <div key={a.label} className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5">
                <span className={`text-base ${a.done ? "" : "grayscale opacity-30"}`}>
                  {a.done ? "🏆" : "🔒"}
                </span>
                <span className={`text-sm ${a.done ? "text-white/70" : "text-white/25"}`}>{a.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Skill Gaps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-white/5 bg-surface-light p-5 lg:col-span-1"
        >
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/30">Skill Gaps</h3>
          {skillGaps.length === 0 ? (
            <p className="text-sm text-green-400/70">No major skill gaps detected!</p>
          ) : (
            <div className="space-y-3">
              {skillGaps.map(([key, val]) => (
                <div key={key}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs text-white/50">{skillLabels[key]}</span>
                    <span className="text-xs font-mono text-white/30">{Math.round(val * 100)}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-red-500/50"
                      style={{ width: `${val * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          <InvestorBadge text="Skill gap detection drives personalized mission generation — each student gets a unique learning path." />
        </motion.div>
      </div>

      {/* Next Missions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="mb-4 text-xl font-bold">Next Missions</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {nextMissions.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="group rounded-2xl border border-white/5 bg-surface-light p-5 transition-colors hover:border-accent-cyan/30 hover:bg-surface-lighter"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  m.difficulty === "Easy"
                    ? "bg-green-500/15 text-green-400"
                    : m.difficulty === "Medium"
                    ? "bg-yellow-500/15 text-yellow-400"
                    : "bg-red-500/15 text-red-400"
                }`}>
                  {m.difficulty}
                </span>
                <span className="text-xs text-white/20">{skillLabels[m.skill]}</span>
              </div>
              <h3 className="mb-2 font-semibold">{m.title}</h3>
              <p className="text-sm leading-relaxed text-white/40">{m.desc}</p>
            </motion.div>
          ))}
        </div>
        <InvestorBadge text="Missions are auto-generated based on skill gaps. In production, an LLM crafts scenario text matched to the student's hobby for maximum engagement." />
      </motion.div>
    </div>
  );
}
