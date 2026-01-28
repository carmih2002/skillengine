"use client";
import Navbar from "@/components/shared/Navbar";
import StudentTable from "@/components/teacher/StudentTable";
import InvestorBadge from "@/components/shared/InvestorBadge";
import { motion } from "framer-motion";

export default function TeacherPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mb-2 text-3xl font-bold">Teacher Dashboard</h1>
          <p className="mb-8 text-white/40">
            Monitor student skill profiles, track improvement, and detect authentic understanding.
          </p>
          <InvestorBadge text="Teachers see real skill data instead of meaningless percentages. This dashboard replaces traditional gradebooks with actionable learning intelligence." />
        </motion.div>

        <div className="mt-6">
          <StudentTable />
        </div>
      </main>
    </>
  );
}
