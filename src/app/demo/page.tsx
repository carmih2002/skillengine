"use client";
import Navbar from "@/components/shared/Navbar";
import Sidebar from "@/components/demo/Sidebar";
import KnowledgeCheck from "@/components/demo/KnowledgeCheck";
import ScenarioPanel from "@/components/demo/ScenarioPanel";
import ParametersPanel from "@/components/demo/ParametersPanel";
import TrajectoryCanvas from "@/components/demo/TrajectoryCanvas";
import SkillSignalPanel from "@/components/demo/SkillSignalPanel";
import { useStore } from "@/store/useStore";

export default function DemoPage() {
  const { knowledgeChecked } = useStore();

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen pt-14">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-5xl space-y-6">
            {/* Knowledge Check */}
            <KnowledgeCheck />

            {knowledgeChecked && (
              <>
                <ScenarioPanel />

                <div className="grid gap-6 lg:grid-cols-2">
                  <ParametersPanel />
                  <TrajectoryCanvas />
                </div>

                <SkillSignalPanel />
              </>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
