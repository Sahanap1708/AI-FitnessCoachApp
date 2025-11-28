"use client";

import { motion } from "framer-motion";
import { usePlanStore } from "@/store/planStore";
import WorkoutPlan from "./WorkoutPlan";
import DietPlan from "./DietPlan";
import AITips from "./AITips";
import VoicePlayer from "./VoicePlayer";
import { Download, RotateCcw, Home } from "lucide-react";
import { exportToPDF } from "@/lib/pdfExport";
import toast from "react-hot-toast";

export default function PlanDisplay() {
  const { plan, userDetails, clearPlan, setPlan, setLoading } = usePlanStore();

  if (!plan) return null;

  const handleExportPDF = async () => {
    try {
      await exportToPDF(plan, userDetails);
      toast.success("Plan exported to PDF!");
    } catch (error) {
      toast.error("Failed to export PDF");
    }
  };

  const handleRegenerate = async () => {
    if (!userDetails) return;
    setLoading(true);
    try {
      const { generatePlan } = await import("@/lib/api");
      const newPlan = await generatePlan(userDetails);
      setPlan(newPlan);
      toast.success("Plan regenerated!");
    } catch (error) {
      toast.error("Failed to regenerate plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-4 justify-between items-center bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 dark:from-blue-500/20 dark:via-purple-500/20 dark:to-pink-500/20 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20 dark:border-gray-700/50"
      >
        <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Your Personalized Plan, {userDetails?.name}! 💪
        </h2>
        <div className="flex flex-wrap gap-3">
          <motion.button
            onClick={handleExportPDF}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </motion.button>
          <motion.button
            onClick={handleRegenerate}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
          >
            <RotateCcw className="w-4 h-4" />
            Regenerate
          </motion.button>
          <motion.button
            onClick={clearPlan}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg hover:shadow-xl font-medium"
          >
            <Home className="w-4 h-4" />
            New Plan
          </motion.button>
        </div>
      </motion.div>

      <VoicePlayer plan={plan} />

      <WorkoutPlan workoutPlan={plan.workoutPlan} />
      <DietPlan dietPlan={plan.dietPlan} />
      <AITips tips={plan.tips} />
    </div>
  );
}

