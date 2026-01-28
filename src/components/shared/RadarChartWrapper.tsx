"use client";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

interface D { skill: string; value: number }

export default function RadarChartWrapper({ data }: { data: D[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="skill" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10 }} />
        <Radar dataKey="value" fill="#8b5cf6" fillOpacity={0.3} stroke="#a78bfa" strokeWidth={2} />
      </RadarChart>
    </ResponsiveContainer>
  );
}
