"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed } from "lucide-react";
import MealCard from "./MealCard";

interface DietPlanProps {
  dietPlan: {
    meals: {
      breakfast: string;
      lunch: string;
      dinner: string;
      snacks: string;
    };
  };
}

export default function DietPlan({ dietPlan }: DietPlanProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-10 border border-white/20 dark:border-gray-700/50 hover:shadow-3xl transition-shadow duration-300"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
          <UtensilsCrossed className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
          Diet Plan
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MealCard meal="Breakfast" description={dietPlan.meals.breakfast} />
        <MealCard meal="Lunch" description={dietPlan.meals.lunch} />
        <MealCard meal="Dinner" description={dietPlan.meals.dinner} />
        <MealCard meal="Snacks" description={dietPlan.meals.snacks} />
      </div>
    </motion.div>
  );
}

