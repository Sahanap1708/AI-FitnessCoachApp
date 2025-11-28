"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function MotivationQuote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    fetchQuote();
  }, []);

  const fetchQuote = async () => {
    try {
      const response = await fetch("/api/motivation");
      const data = await response.json();
      setQuote(data.quote);
    } catch (error) {
      setQuote("Your body can stand almost anything. It's your mind you need to convince.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="max-w-3xl mx-auto mb-8 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 rounded-2xl p-6 md:p-8 shadow-2xl border border-white/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/50 to-pink-600/50 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      <div className="flex items-start gap-4 relative z-10">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Sparkles className="w-8 h-8 text-white mt-1 flex-shrink-0 drop-shadow-lg" />
        </motion.div>
        <div>
          <p className="text-white text-lg md:text-xl font-semibold italic leading-relaxed drop-shadow-md">&ldquo;{quote}&rdquo;</p>
          <p className="text-white/90 text-sm md:text-base mt-3 font-medium">✨ Daily Motivation</p>
        </div>
      </div>
    </motion.div>
  );
}

