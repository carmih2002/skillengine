"use client";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";

export default function TrajectoryCanvas() {
  const { attempts, params, world } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animProgress, setAnimProgress] = useState(1);
  const animRef = useRef<number>(0);

  const latestAttempt = attempts[attempts.length - 1];

  // Animate when new attempt is added
  useEffect(() => {
    if (!latestAttempt) return;
    setAnimProgress(0);
    const start = performance.now();
    const duration = 1500;

    const animate = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(elapsed / duration, 1);
      setAnimProgress(p);
      if (p < 1) animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [attempts.length]); // eslint-disable-line react-hooks/exhaustive-deps

  // Draw
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Compute scale
    const maxX = Math.max(params.distance * 1.5, 8);
    const maxY = Math.max(params.hoopHeight * 2, 6);
    const scaleX = (W - 80) / maxX;
    const scaleY = (H - 60) / maxY;
    const oX = 40;
    const oY = H - 30;

    const toCanvasX = (x: number) => oX + x * scaleX;
    const toCanvasY = (y: number) => oY - y * scaleY;

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= maxX; x += 1) {
      const cx = toCanvasX(x);
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
    }
    for (let y = 0; y <= maxY; y += 1) {
      const cy = toCanvasY(y);
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
    }

    // Ground
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(oX, oY);
    ctx.lineTo(W - 20, oY);
    ctx.stroke();

    // Hoop
    const hoopX = toCanvasX(params.distance);
    const hoopY = toCanvasY(params.hoopHeight);
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hoopX - 12, hoopY);
    ctx.lineTo(hoopX + 12, hoopY);
    ctx.stroke();
    // Backboard
    ctx.strokeStyle = "rgba(249,115,22,0.4)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hoopX + 14, hoopY - 20);
    ctx.lineTo(hoopX + 14, hoopY + 10);
    ctx.stroke();

    // Labels
    ctx.fillStyle = "rgba(255,255,255,0.25)";
    ctx.font = "10px system-ui";
    ctx.fillText(`${params.distance.toFixed(1)}m`, hoopX - 10, oY + 15);
    ctx.fillText(`${params.hoopHeight.toFixed(1)}m`, hoopX + 20, hoopY + 4);

    // Draw all previous attempts (dimmed)
    attempts.slice(0, -1).forEach((a) => {
      ctx.strokeStyle = "rgba(139,92,246,0.2)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      a.trajectory.forEach((p, i) => {
        const cx = toCanvasX(p.x);
        const cy = toCanvasY(p.y);
        if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Draw current attempt (animated)
    if (latestAttempt) {
      const traj = latestAttempt.trajectory;
      const drawCount = Math.floor(traj.length * animProgress);

      // Glow
      ctx.shadowColor = latestAttempt.hit ? "#22c55e" : "#8b5cf6";
      ctx.shadowBlur = 8;
      ctx.strokeStyle = latestAttempt.hit ? "#22c55e" : "#a78bfa";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < drawCount; i++) {
        const p = traj[i];
        const cx = toCanvasX(p.x);
        const cy = toCanvasY(p.y);
        if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Ball
      if (drawCount > 0) {
        const last = traj[drawCount - 1];
        const bx = toCanvasX(last.x);
        const by = toCanvasY(last.y);
        ctx.fillStyle = latestAttempt.hit ? "#22c55e" : "#e4e4ed";
        ctx.beginPath();
        ctx.arc(bx, by, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // World icon
    const icons: Record<string, string> = { basketball: "🏀", plane: "✈️", space: "🚀" };
    ctx.font = "20px serif";
    ctx.fillText(icons[world] || "🏀", oX - 5, toCanvasY(params.y0) + 7);
  }, [attempts, animProgress, params, world, latestAttempt]);

  return (
    <div className="relative rounded-2xl border border-white/5 bg-surface-light p-4">
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white/50">Trajectory</h3>
      <canvas
        ref={canvasRef}
        width={600}
        height={340}
        className="w-full rounded-lg bg-black/30"
      />

      <AnimatePresence>
        {latestAttempt && animProgress >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-3 rounded-lg px-4 py-3 text-sm ${
              latestAttempt.hit
                ? "bg-green-500/10 text-green-400 ring-1 ring-green-500/20"
                : "bg-red-500/10 text-red-400 ring-1 ring-red-500/20"
            }`}
          >
            {latestAttempt.hit ? "✓ " : "✗ "}
            {latestAttempt.feedback}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
