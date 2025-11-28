"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2 } from "lucide-react";
import { GeneratedPlan } from "@/store/planStore";
import toast from "react-hot-toast";

interface VoicePlayerProps {
  plan: GeneratedPlan;
}

export default function VoicePlayer({ plan }: VoicePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSection, setCurrentSection] = useState<"workout" | "diet" | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const generateText = (section: "workout" | "diet") => {
    if (section === "workout") {
      let text = "Workout Plan. ";
      plan.workoutPlan.dailyRoutines.forEach((routine) => {
        text += `${routine.day}. `;
        routine.exercises.forEach((ex) => {
          text += `${ex.name}. Sets: ${ex.sets}. Reps: ${ex.reps}. Rest: ${ex.rest}. `;
        });
      });
      return text;
    } else {
      return `Diet Plan. Breakfast: ${plan.dietPlan.meals.breakfast}. Lunch: ${plan.dietPlan.meals.lunch}. Dinner: ${plan.dietPlan.meals.dinner}. Snacks: ${plan.dietPlan.meals.snacks}.`;
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const handlePlay = async (section: "workout" | "diet") => {
    if (isPlaying && currentSection === section) {
      // Stop playing
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      setIsPlaying(false);
      setCurrentSection(null);
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
        setAudioUrl(null);
      }
      return;
    }

    try {
      setCurrentSection(section);
      setIsPlaying(true);
      const text = generateText(section);
      
      const response = await fetch("/api/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) throw new Error("Failed to generate voice");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);

      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        setIsPlaying(false);
        setCurrentSection(null);
        URL.revokeObjectURL(url);
        setAudioUrl(null);
        audioRef.current = null;
      };
      audio.onerror = () => {
        setIsPlaying(false);
        setCurrentSection(null);
        URL.revokeObjectURL(url);
        setAudioUrl(null);
        audioRef.current = null;
        toast.error("Error playing audio");
      };
      await audio.play();
    } catch (error) {
      console.error("Error playing voice:", error);
      toast.error("Voice feature requires API key setup");
      setIsPlaying(false);
      setCurrentSection(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-rose-500/10 dark:from-purple-500/20 dark:via-pink-500/20 dark:to-rose-500/20 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-purple-200/50 dark:border-purple-700/50"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
          <Volume2 className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Read My Plan
        </h3>
      </div>
      <div className="flex gap-4">
        <motion.button
          onClick={() => handlePlay("workout")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg ${
            isPlaying && currentSection === "workout"
              ? "bg-gradient-to-r from-red-500 to-rose-600 text-white hover:shadow-xl"
              : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700 hover:shadow-xl"
          }`}
        >
          {isPlaying && currentSection === "workout" ? (
            <>
              <Pause className="w-4 h-4" />
              Stop Workout
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Play Workout Plan
            </>
          )}
        </motion.button>
        <motion.button
          onClick={() => handlePlay("diet")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg ${
            isPlaying && currentSection === "diet"
              ? "bg-gradient-to-r from-red-500 to-rose-600 text-white hover:shadow-xl"
              : "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 hover:shadow-xl"
          }`}
        >
          {isPlaying && currentSection === "diet" ? (
            <>
              <Pause className="w-4 h-4" />
              Stop Diet
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Play Diet Plan
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

