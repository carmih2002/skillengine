"use client";
import { MockStudent, skillLabels } from "@/data/mock";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

interface Props {
  student: MockStudent;
}

export default function StudentDetail({ student }: Props) {
  const radarData = Object.entries(student.skills).map(([key, val]) => ({
    skill: skillLabels[key] || key,
    value: Math.round(val * 100),
  }));

  return (
    <div className="rounded-2xl border border-white/5 bg-surface-light p-6">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-purple/20 text-sm font-bold text-accent-neon">
          {student.avatar}
        </div>
        <div>
          <h3 className="text-lg font-semibold">{student.name}</h3>
          <p className="text-sm text-white/40">Hobby: {student.hobby} · Improvement: +{student.improvementRate}%</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Skill Radar */}
        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Skill Profile</h4>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} />
                <Radar dataKey="value" fill="#8b5cf6" fillOpacity={0.3} stroke="#a78bfa" strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attempt Timeline */}
        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/30">Attempt Timeline</h4>
          <div className="space-y-3">
            {student.attempts.map((a) => (
              <div key={a.id} className="rounded-lg bg-white/5 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs text-white/30">{a.timestamp}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    a.hit ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"
                  }`}>
                    {a.hit ? "Hit" : "Miss"}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-white/30">v₀</span>
                    <p className="font-mono text-white/70">{a.v0} m/s</p>
                  </div>
                  <div>
                    <span className="text-white/30">θ</span>
                    <p className="font-mono text-white/70">{a.theta}°</p>
                  </div>
                  <div>
                    <span className="text-white/30">Error</span>
                    <p className="font-mono text-white/70">{a.errorDist.toFixed(2)}m</p>
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <span className="text-white/30">Accuracy</span>
                    <p className="font-mono text-accent-blue">{Math.round(a.skillSignal.modelAccuracy * 100)}%</p>
                  </div>
                  <div>
                    <span className="text-white/30">Iteration</span>
                    <p className="font-mono text-accent-purple">{Math.round(a.skillSignal.iterationQuality * 100)}%</p>
                  </div>
                  <div>
                    <span className="text-white/30">Physics</span>
                    <p className="font-mono text-accent-cyan">{Math.round(a.skillSignal.physicsUnderstanding * 100)}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
