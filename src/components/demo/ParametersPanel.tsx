"use client";
import { useState } from "react";
import { useStore } from "@/store/useStore";
import { parseFunctionInput } from "@/lib/parser";
import { simulateProjectile, computeSkillSignal } from "@/lib/physics";
import InvestorBadge from "../shared/InvestorBadge";

export default function ParametersPanel() {
  const {
    inputMode, setInputMode, params, setParams, epsilon, difficulty, hintsEnabled,
    addAttempt, attempts, skillProfile, setSkillSignal,
  } = useStore();

  const [code, setCode] = useState("v0 = 7\ntheta = 52");
  const [parseErrors, setParseErrors] = useState<string[]>([]);

  const showY0 = difficulty === "advanced" || difficulty === "intermediate";

  const handleLaunch = () => {
    let v0 = params.v0;
    let theta = params.theta;

    if (inputMode === "function") {
      const vars = { distance: params.distance, g: params.g, y0: params.y0, hoopheight: params.hoopHeight };
      const result = parseFunctionInput(code, vars);
      if (result.errors.length > 0) {
        setParseErrors(result.errors);
        return;
      }
      setParseErrors([]);
      v0 = result.v0!;
      theta = result.theta!;
      setParams({ v0, theta });
    }

    const sim = simulateProjectile(v0, theta, params.g, params.y0, params.distance, params.hoopHeight, epsilon);
    addAttempt({
      v0, theta,
      hit: sim.hit,
      yAtTarget: sim.yAtTarget,
      errorDist: sim.errorDist,
      trajectory: sim.trajectory.map((p) => ({ x: p.x, y: p.y })),
      feedback: sim.feedback,
    });

    // After 2 attempts, compute skill signal
    const allAttempts = [...attempts, { hit: sim.hit, errorDist: sim.errorDist }];
    if (allAttempts.length >= 2) {
      const signal = computeSkillSignal(allAttempts, skillProfile);
      setSkillSignal(signal);
    }
  };

  const canLaunch = attempts.length < 2;

  return (
    <div className="rounded-2xl border border-white/5 bg-surface-light p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">Parameters</h3>
        <div className="flex rounded-lg bg-white/5 p-0.5">
          {(["manual", "function"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setInputMode(m)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                inputMode === m ? "bg-accent-purple/25 text-accent-neon" : "text-white/40 hover:text-white/60"
              }`}
            >
              {m === "manual" ? "Sliders" : "Function"}
            </button>
          ))}
        </div>
      </div>

      {inputMode === "manual" ? (
        <div className="space-y-4">
          <SliderParam label="g (m/s²)" value={params.g} min={1} max={20} step={0.01}
            onChange={(v) => setParams({ g: v })} disabled={difficulty === "beginner"} />
          <SliderParam label="Distance to hoop (m)" value={params.distance} min={1} max={15} step={0.1}
            onChange={(v) => setParams({ distance: v })} />
          {showY0 && (
            <SliderParam label="Launch height y₀ (m)" value={params.y0} min={0.5} max={3} step={0.05}
              onChange={(v) => setParams({ y0: v })} />
          )}
          <SliderParam label="Hoop height (m)" value={params.hoopHeight} min={2} max={5} step={0.05}
            onChange={(v) => setParams({ hoopHeight: v })} disabled />
          <SliderParam label="Initial velocity v₀ (m/s)" value={params.v0} min={1} max={30} step={0.1}
            onChange={(v) => setParams({ v0: v })} />
          <SliderParam label="Angle θ (degrees)" value={params.theta} min={5} max={85} step={0.5}
            onChange={(v) => setParams({ theta: v })} />
        </div>
      ) : (
        <div>
          <p className="mb-2 text-xs text-white/30">
            Available variables: <code className="text-accent-cyan/60">distance, g, y0, hoopHeight, pi</code>
          </p>
          <textarea
            value={code}
            onChange={(e) => { setCode(e.target.value); setParseErrors([]); }}
            rows={4}
            className="code-editor w-full rounded-lg border border-white/10 bg-black/40 p-3 text-sm text-accent-cyan/80 outline-none focus:border-accent-purple/50"
            placeholder={"v0 = 12.5\ntheta = 52"}
          />
          {parseErrors.length > 0 && (
            <div className="mt-2 space-y-1">
              {parseErrors.map((e, i) => (
                <p key={i} className="text-xs text-red-400">{e}</p>
              ))}
              {hintsEnabled && (
                <p className="text-xs text-yellow-400/70">
                  Hint: Use simple math expressions like <code>v0 = (distance * g) ^ 0.5</code>
                </p>
              )}
            </div>
          )}
        </div>
      )}

      <button
        onClick={handleLaunch}
        disabled={!canLaunch}
        className={`mt-5 w-full rounded-xl py-3 text-sm font-semibold transition-all ${
          canLaunch
            ? "bg-gradient-to-r from-accent-blue to-accent-purple text-white shadow-lg shadow-accent-purple/20 hover:scale-[1.02]"
            : "cursor-not-allowed bg-white/5 text-white/20"
        }`}
      >
        {!canLaunch ? `All ${attempts.length} Attempts Used` : `Launch (Attempt ${attempts.length + 1}/2)`}
      </button>

      <InvestorBadge text="Function Mode detects algebraic thinking patterns — a cheat-proof signal that MCQs can never capture." />
    </div>
  );
}

function SliderParam({ label, value, min, max, step, onChange, disabled }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; disabled?: boolean;
}) {
  return (
    <div className={disabled ? "opacity-50" : ""}>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs text-white/40">{label}</span>
        <span className="text-xs font-mono text-white/70">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min} max={max} step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        disabled={disabled}
        className="w-full accent-accent-purple"
      />
    </div>
  );
}
