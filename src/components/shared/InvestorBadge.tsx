"use client";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence } from "framer-motion";

export default function InvestorBadge({ text }: { text: string }) {
  const { investorMode } = useStore();
  return (
    <AnimatePresence>
      {investorMode && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-2 rounded-lg border border-accent-purple/20 bg-accent-purple/5 px-3 py-2 text-xs text-accent-neon/80"
        >
          💡 {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
