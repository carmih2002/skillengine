"use client";
import Navbar from "@/components/shared/Navbar";
import StudentProfile from "@/components/student/StudentProfile";

export default function StudentPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <StudentProfile />
      </main>
    </>
  );
}
