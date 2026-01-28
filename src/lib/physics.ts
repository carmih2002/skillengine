// ── Physics Engine for Projectile Motion ──

export interface TrajectoryPoint {
  x: number;
  y: number;
  t: number;
}

export interface SimulationResult {
  trajectory: TrajectoryPoint[];
  yAtTarget: number;
  hit: boolean;
  errorDist: number;
  maxHeight: number;
  totalTime: number;
  feedback: string;
}

export function simulateProjectile(
  v0: number,
  thetaDeg: number,
  g: number,
  y0: number,
  targetDistance: number,
  hoopHeight: number,
  epsilon: number
): SimulationResult {
  const theta = (thetaDeg * Math.PI) / 180;
  const vx = v0 * Math.cos(theta);
  const vy = v0 * Math.sin(theta);

  const dt = 0.01;
  const trajectory: TrajectoryPoint[] = [];
  let t = 0;
  let maxHeight = y0;
  let yAtTarget = -999;
  let passedTarget = false;

  // Generate trajectory until ball hits ground or goes too far
  while (t < 20) {
    const x = vx * t;
    const y = y0 + vy * t - 0.5 * g * t * t;

    trajectory.push({ x, y, t });

    if (y > maxHeight) maxHeight = y;

    // Check if we've reached or passed target distance
    if (!passedTarget && x >= targetDistance) {
      // Interpolate y at exact target distance
      const tAtTarget = targetDistance / vx;
      yAtTarget = y0 + vy * tAtTarget - 0.5 * g * tAtTarget * tAtTarget;
      passedTarget = true;
    }

    // Stop if below ground
    if (y < 0 && t > 0.1) break;
    // Stop if way past target
    if (x > targetDistance * 3) break;

    t += dt;
  }

  if (!passedTarget && vx > 0) {
    const tAtTarget = targetDistance / vx;
    yAtTarget = y0 + vy * tAtTarget - 0.5 * g * tAtTarget * tAtTarget;
  }

  const errorDist = Math.abs(yAtTarget - hoopHeight);
  const hit = errorDist <= epsilon;

  // Generate feedback
  let feedback: string;
  if (hit) {
    feedback = "Nothing but net! Perfect shot.";
  } else if (yAtTarget > hoopHeight + epsilon) {
    const diff = yAtTarget - hoopHeight;
    if (diff > 2) feedback = "Way too high! Reduce the angle or initial velocity significantly.";
    else if (diff > 0.8) feedback = "Too high. Try lowering the angle by a few degrees.";
    else feedback = "Almost! Just slightly too high — fine-tune your angle down by 1-2°.";
  } else {
    const diff = hoopHeight - yAtTarget;
    if (diff > 2) feedback = "Way too low! Increase the velocity or raise the angle.";
    else if (diff > 0.8) feedback = "Too low. Try increasing the angle or adding more speed.";
    else feedback = "So close! Just a touch more height — bump the angle or speed slightly.";
  }

  return {
    trajectory,
    yAtTarget,
    hit,
    errorDist,
    maxHeight,
    totalTime: t,
    feedback,
  };
}

export function computeSkillSignal(
  attempts: { hit: boolean; errorDist: number }[],
  skillProfile: Record<string, boolean>
): { modelAccuracy: number; iterationQuality: number; physicsUnderstanding: number } {
  if (attempts.length === 0) return { modelAccuracy: 0, iterationQuality: 0, physicsUnderstanding: 0 };

  const last = attempts[attempts.length - 1];
  const modelAccuracy = Math.max(0, Math.min(1, 1 - last.errorDist / 3));

  // Iteration quality: did they improve between attempts?
  let iterationQuality = 0.5;
  if (attempts.length >= 2) {
    const prev = attempts[attempts.length - 2];
    const improvement = prev.errorDist - last.errorDist;
    iterationQuality = improvement > 0 ? Math.min(1, 0.5 + improvement / 2) : Math.max(0, 0.3 - Math.abs(improvement) / 5);
    if (last.hit) iterationQuality = Math.max(iterationQuality, 0.85);
  }

  // Physics understanding from knowledge check
  const known = Object.values(skillProfile).filter(Boolean).length;
  const total = Object.values(skillProfile).length || 1;
  const physicsUnderstanding = known / total;

  return {
    modelAccuracy: Math.round(modelAccuracy * 100) / 100,
    iterationQuality: Math.round(iterationQuality * 100) / 100,
    physicsUnderstanding: Math.round(physicsUnderstanding * 100) / 100,
  };
}
