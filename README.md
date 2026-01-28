# SkillEngine — Investor Demo

**"The student's knowledge IS the game engine."**

A cheat-proof adaptive assessment platform that turns every test into a personalized physics simulation. Students prove understanding by solving real-world scenarios — not by memorizing answers.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No internet, backend, or API keys required — everything runs locally.

## What This Demo Shows

| Page | Route | Description |
|------|-------|-------------|
| **Landing** | `/` | Hero, value props, how-it-works |
| **Demo Playground** | `/demo` | Interactive simulation — the core product experience |
| **Teacher Dashboard** | `/teacher` | Class overview with skill profiles, cheat resistance scores |
| **Student Profile** | `/student` | Individual skill map, achievements, personalized next missions |

### Demo Playground Flow

1. **Choose** subject, topic, and world/theme (sidebar)
2. **Knowledge Check** — self-assess skills → Mock AI calibrates difficulty
3. **Set Parameters** — sliders or Function Mode (safe parser, no `eval`)
4. **Launch** — watch the real-time trajectory animation
5. **Iterate** — 2 attempts, like free throws
6. **Skill Signal** — multi-dimensional assessment replaces single grade

### Investor Mode

Toggle "Investor Mode" in the navbar to see contextual business insights next to each feature.

## Tech Stack

- **Next.js 14** (App Router) + TypeScript
- **TailwindCSS** — dark premium theme
- **Framer Motion** — animations
- **Zustand** — state management
- **Recharts** — charts (radar, bar)
- **Custom safe parser** — no `eval`, supports `+`, `-`, `*`, `/`, `^`, parentheses, predefined variables

## Project Structure

```
src/
├── app/           # Pages (landing, demo, teacher, student)
├── components/    # UI components by feature
│   ├── landing/
│   ├── demo/
│   ├── teacher/
│   ├── student/
│   └── shared/
├── data/          # Mock data (students, subjects, worlds)
├── lib/           # Physics engine + safe expression parser
└── store/         # Zustand global state
```
