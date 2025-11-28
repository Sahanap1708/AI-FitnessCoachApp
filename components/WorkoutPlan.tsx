"use client";

import { motion } from "framer-motion";
import { Dumbbell } from "lucide-react";
import ExerciseCard from "./ExerciseCard";

interface WorkoutPlanProps {
  workoutPlan: {
    dailyRoutines: Array<{
      day: string;
      exercises: Array<{
        name: string;
        sets: string;
        reps: string;
        rest: string;
      }>;
    }>;
  };
}

export default function WorkoutPlan({ workoutPlan }: WorkoutPlanProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-10 border border-white/20 dark:border-gray-700/50 hover:shadow-3xl transition-shadow duration-300"
    >
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
          <Dumbbell className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Workout Plan
        </h2>
      </div>

      <div className="space-y-6">
        {workoutPlan.dailyRoutines.map((routine, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="border-l-4 border-gradient-to-b from-blue-500 to-purple-500 pl-6 mb-6 p-4 rounded-r-xl bg-gradient-to-r from-blue-50/50 to-transparent dark:from-blue-900/20 dark:to-transparent"
          >
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
              {routine.day}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {routine.exercises.map((exercise, exIdx) => (
                <ExerciseCard key={exIdx} exercise={exercise} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

