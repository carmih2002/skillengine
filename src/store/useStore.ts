import { create } from "zustand";

export interface SkillProfile {
  [skill: string]: boolean;
}

export interface SimParams {
  g: number;
  distance: number;
  y0: number;
  hoopHeight: number;
  v0: number;
  theta: number;
}

export interface AttemptResult {
  v0: number;
  theta: number;
  hit: boolean;
  yAtTarget: number;
  errorDist: number;
  trajectory: { x: number; y: number }[];
  feedback: string;
}

export interface SkillSignal {
  modelAccuracy: number;
  iterationQuality: number;
  physicsUnderstanding: number;
}

interface AppState {
  // Navigation
  investorMode: boolean;
  toggleInvestorMode: () => void;

  // Demo config
  subject: string;
  topic: string;
  world: string;
  setSubject: (s: string) => void;
  setTopic: (t: string) => void;
  setWorld: (w: string) => void;

  // Knowledge check
  skillProfile: SkillProfile;
  setSkillProfile: (sp: SkillProfile) => void;
  knowledgeChecked: boolean;
  setKnowledgeChecked: (v: boolean) => void;

  // AI-derived difficulty
  difficulty: "beginner" | "intermediate" | "advanced";
  hintsEnabled: boolean;
  epsilon: number;

  // Params
  inputMode: "manual" | "function";
  setInputMode: (m: "manual" | "function") => void;
  params: SimParams;
  setParams: (p: Partial<SimParams>) => void;

  // Attempts
  attempts: AttemptResult[];
  addAttempt: (a: AttemptResult) => void;
  resetAttempts: () => void;

  // Skill signal (after 2 attempts)
  skillSignal: SkillSignal | null;
  setSkillSignal: (s: SkillSignal) => void;
}

const defaultParams: SimParams = {
  g: 9.81,
  distance: 4.6,
  y0: 1.8,
  hoopHeight: 3.05,
  v0: 7,
  theta: 52,
};

export const useStore = create<AppState>((set, get) => ({
  investorMode: false,
  toggleInvestorMode: () => set((s) => ({ investorMode: !s.investorMode })),

  subject: "physics",
  topic: "projectile",
  world: "basketball",
  setSubject: (subject) => set({ subject }),
  setTopic: (topic) => set({ topic }),
  setWorld: (world) => set({ world }),

  skillProfile: {},
  setSkillProfile: (sp) => {
    const checked = Object.values(sp);
    const total = checked.length;
    const known = checked.filter(Boolean).length;
    const ratio = total > 0 ? known / total : 0;
    const difficulty: "beginner" | "intermediate" | "advanced" =
      ratio < 0.4 ? "beginner" : ratio < 0.75 ? "intermediate" : "advanced";
    const hintsEnabled = ratio < 0.6;
    const epsilon = difficulty === "beginner" ? 0.6 : difficulty === "intermediate" ? 0.35 : 0.15;
    set({ skillProfile: sp, difficulty, hintsEnabled, epsilon });
  },
  knowledgeChecked: false,
  setKnowledgeChecked: (v) => set({ knowledgeChecked: v }),

  difficulty: "intermediate",
  hintsEnabled: true,
  epsilon: 0.35,

  inputMode: "manual",
  setInputMode: (m) => set({ inputMode: m }),
  params: defaultParams,
  setParams: (p) => set((s) => ({ params: { ...s.params, ...p } })),

  attempts: [],
  addAttempt: (a) => set((s) => ({ attempts: [...s.attempts, a] })),
  resetAttempts: () => set({ attempts: [], skillSignal: null }),

  skillSignal: null,
  setSkillSignal: (s) => set({ skillSignal: s }),
}));
