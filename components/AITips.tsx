"use client";

import { motion } from "framer-motion";
import { Lightbulb, Heart, TrendingUp } from "lucide-react";

interface AITipsProps {
  tips: {
    lifestyle: string[];
    posture: string[];
    motivation: string[];
  };
}

export default function AITips({ tips }: AITipsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-10 border border-white/20 dark:border-gray-700/50 hover:shadow-3xl transition-shadow duration-300"
    >
      <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 bg-clip-text text-transparent mb-8">
        AI Tips & Motivation
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-6 border border-blue-200 dark:border-gray-600 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4 shadow-md">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
            Lifestyle Tips
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300">
            {tips.lifestyle.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-6 border border-green-200 dark:border-gray-600 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-4 shadow-md">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
            Posture Tips
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300">
            {tips.posture.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-green-600">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05, y: -5 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl p-6 border border-purple-200 dark:border-gray-600 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mb-4 shadow-md">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">
            Motivation
          </h3>
          <ul className="space-y-2 text-gray-600 dark:text-gray-300">
            {tips.motivation.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-purple-600">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
}

