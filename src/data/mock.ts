// ── Mock Data for SkillEngine Demo ──

export interface KnowledgeQuestion {
  id: string;
  text: string;
  skill: string;
}

export interface Subject {
  id: string;
  name: string;
  topics: Topic[];
}

export interface Topic {
  id: string;
  name: string;
  questions: KnowledgeQuestion[];
}

export interface World {
  id: string;
  name: string;
  icon: string;
  scenarioText: string;
}

export interface MockStudent {
  id: string;
  name: string;
  avatar: string;
  hobby: string;
  skills: Record<string, number>;
  attempts: AttemptRecord[];
  cheatResistance: number;
  improvementRate: number;
}

export interface AttemptRecord {
  id: number;
  timestamp: string;
  topic: string;
  v0: number;
  theta: number;
  hit: boolean;
  errorDist: number;
  skillSignal: { modelAccuracy: number; iterationQuality: number; physicsUnderstanding: number };
}

export const subjects: Subject[] = [
  {
    id: "physics",
    name: "Physics",
    topics: [
      {
        id: "projectile",
        name: "Projectile Motion",
        questions: [
          { id: "q1", text: "I know the gravitational constant g ≈ 9.81 m/s²", skill: "gravity" },
          { id: "q2", text: "I can decompose velocity into horizontal & vertical components", skill: "decomposition" },
          { id: "q3", text: "I know the kinematic equations of motion", skill: "kinematics" },
          { id: "q4", text: "I understand quadratic functions and parabolas", skill: "functions" },
          { id: "q5", text: "I know basic trigonometry (sin, cos, tan)", skill: "trigonometry" },
        ],
      },
      {
        id: "horizontal",
        name: "Horizontal Throw",
        questions: [
          { id: "q1h", text: "I know that horizontal velocity stays constant", skill: "gravity" },
          { id: "q2h", text: "I can calculate free-fall time from height", skill: "decomposition" },
          { id: "q3h", text: "I know horizontal distance = v₀ × t", skill: "kinematics" },
          { id: "q4h", text: "I understand linear functions", skill: "functions" },
          { id: "q5h", text: "I know how to use Pythagorean theorem", skill: "trigonometry" },
        ],
      },
    ],
  },
  {
    id: "math",
    name: "Mathematics",
    topics: [
      {
        id: "projectile",
        name: "Quadratic Functions (Projectile)",
        questions: [
          { id: "qm1", text: "I understand the concept of a function f(x)", skill: "gravity" },
          { id: "qm2", text: "I can find the vertex of a parabola", skill: "decomposition" },
          { id: "qm3", text: "I know how to solve quadratic equations", skill: "kinematics" },
          { id: "qm4", text: "I can graph a parabola by hand", skill: "functions" },
          { id: "qm5", text: "I know the discriminant and its meaning", skill: "trigonometry" },
        ],
      },
    ],
  },
];

export const worlds: World[] = [
  {
    id: "basketball",
    name: "Basketball",
    icon: "🏀",
    scenarioText:
      "It's Game 7, final seconds. Michael Jordan stands at the free-throw line. You control the physics — find the perfect shot to win the championship.",
  },
  {
    id: "plane",
    name: "Paper Plane",
    icon: "✈️",
    scenarioText:
      "You're engineering the ultimate paper plane. Calculate the perfect launch angle and speed to land it precisely on the target desk across the classroom.",
  },
  {
    id: "space",
    name: "Space Launch",
    icon: "🚀",
    scenarioText:
      "Mission Control needs your calculations. Launch the probe at the right velocity and angle to reach the orbital station. Physics is your only tool.",
  },
];

export const mockStudents: MockStudent[] = [
  {
    id: "s1",
    name: "Noa Levi",
    avatar: "NL",
    hobby: "Basketball",
    skills: { gravity: 0.9, decomposition: 0.8, kinematics: 0.7, functions: 0.85, trigonometry: 0.6 },
    attempts: [
      { id: 1, timestamp: "2025-01-15 09:30", topic: "Projectile", v0: 10, theta: 50, hit: false, errorDist: 1.2, skillSignal: { modelAccuracy: 0.55, iterationQuality: 0.4, physicsUnderstanding: 0.65 } },
      { id: 2, timestamp: "2025-01-15 09:35", topic: "Projectile", v0: 11.2, theta: 48, hit: true, errorDist: 0.15, skillSignal: { modelAccuracy: 0.88, iterationQuality: 0.9, physicsUnderstanding: 0.82 } },
    ],
    cheatResistance: 94,
    improvementRate: 38,
  },
  {
    id: "s2",
    name: "Amit Cohen",
    avatar: "AC",
    hobby: "Space",
    skills: { gravity: 0.7, decomposition: 0.5, kinematics: 0.6, functions: 0.4, trigonometry: 0.3 },
    attempts: [
      { id: 1, timestamp: "2025-01-15 10:00", topic: "Projectile", v0: 15, theta: 30, hit: false, errorDist: 3.5, skillSignal: { modelAccuracy: 0.3, iterationQuality: 0.2, physicsUnderstanding: 0.4 } },
      { id: 2, timestamp: "2025-01-15 10:08", topic: "Projectile", v0: 13, theta: 40, hit: false, errorDist: 1.8, skillSignal: { modelAccuracy: 0.45, iterationQuality: 0.6, physicsUnderstanding: 0.5 } },
    ],
    cheatResistance: 87,
    improvementRate: 52,
  },
  {
    id: "s3",
    name: "Maya Rubin",
    avatar: "MR",
    hobby: "Paper Planes",
    skills: { gravity: 0.95, decomposition: 0.92, kinematics: 0.88, functions: 0.9, trigonometry: 0.85 },
    attempts: [
      { id: 1, timestamp: "2025-01-15 11:00", topic: "Projectile", v0: 11, theta: 49, hit: true, errorDist: 0.08, skillSignal: { modelAccuracy: 0.92, iterationQuality: 0.85, physicsUnderstanding: 0.95 } },
    ],
    cheatResistance: 97,
    improvementRate: 12,
  },
  {
    id: "s4",
    name: "Yonatan Haim",
    avatar: "YH",
    hobby: "Basketball",
    skills: { gravity: 0.6, decomposition: 0.55, kinematics: 0.5, functions: 0.45, trigonometry: 0.4 },
    attempts: [
      { id: 1, timestamp: "2025-01-16 08:15", topic: "Projectile", v0: 8, theta: 60, hit: false, errorDist: 2.1, skillSignal: { modelAccuracy: 0.35, iterationQuality: 0.3, physicsUnderstanding: 0.45 } },
      { id: 2, timestamp: "2025-01-16 08:22", topic: "Projectile", v0: 10.5, theta: 52, hit: false, errorDist: 0.7, skillSignal: { modelAccuracy: 0.6, iterationQuality: 0.7, physicsUnderstanding: 0.55 } },
    ],
    cheatResistance: 91,
    improvementRate: 45,
  },
  {
    id: "s5",
    name: "Shira David",
    avatar: "SD",
    hobby: "Space",
    skills: { gravity: 0.8, decomposition: 0.75, kinematics: 0.82, functions: 0.7, trigonometry: 0.78 },
    attempts: [
      { id: 1, timestamp: "2025-01-16 09:00", topic: "Projectile", v0: 12, theta: 45, hit: false, errorDist: 0.9, skillSignal: { modelAccuracy: 0.65, iterationQuality: 0.55, physicsUnderstanding: 0.72 } },
      { id: 2, timestamp: "2025-01-16 09:06", topic: "Projectile", v0: 11.5, theta: 47, hit: true, errorDist: 0.2, skillSignal: { modelAccuracy: 0.85, iterationQuality: 0.88, physicsUnderstanding: 0.8 } },
    ],
    cheatResistance: 93,
    improvementRate: 30,
  },
];

export const skillLabels: Record<string, string> = {
  gravity: "Gravity Constant",
  decomposition: "Velocity Decomposition",
  kinematics: "Equations of Motion",
  functions: "Functions & Graphs",
  trigonometry: "Trigonometry",
};
