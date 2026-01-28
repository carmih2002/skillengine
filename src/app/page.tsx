"use client";
import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/landing/Hero";
import ValueCards from "@/components/landing/ValueCards";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-14">
        <Hero />
        <ValueCards />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
