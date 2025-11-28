"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { generateExerciseImage } from "@/lib/imageGeneration";
import Image from "next/image";
import { Loader2, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

interface ExerciseCardProps {
  exercise: {
    name: string;
    sets: string;
    reps: string;
    rest: string;
  };
}

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageClick = async () => {
    if (imageUrl || loadingImage) return;
    setLoadingImage(true);
    setError(null);
    try {
      const url = await generateExerciseImage(exercise.name);
      if (url && url.includes("placeholder")) {
        toast.error("Image generation requires OpenAI API key");
        setError("API key required");
      } else {
        setImageUrl(url);
        toast.success("Image generated!");
      }
    } catch (error) {
      console.error("Error generating image:", error);
      toast.error("Failed to generate image. Please try again.");
      setError("Failed to load image");
    } finally {
      setLoadingImage(false);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl p-5 cursor-pointer border border-gray-200 dark:border-gray-600 shadow-md hover:shadow-xl transition-all duration-300 group"
      onClick={handleImageClick}
    >
      <h4 className="font-bold text-lg text-gray-800 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {exercise.name}
      </h4>
      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
        <p>Sets: {exercise.sets}</p>
        <p>Reps: {exercise.reps}</p>
        <p>Rest: {exercise.rest}</p>
      </div>
      {loadingImage && (
        <div className="mt-4 flex flex-col items-center justify-center py-4">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600 mb-2" />
          <p className="text-xs text-gray-500 dark:text-gray-400">Generating...</p>
        </div>
      )}
      {error && !loadingImage && (
        <div className="mt-4 flex flex-col items-center justify-center py-4">
          <AlertCircle className="w-6 h-6 text-red-500 mb-2" />
          <p className="text-xs text-red-500 dark:text-red-400">{error}</p>
        </div>
      )}
      {imageUrl && !error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 rounded-lg overflow-hidden"
        >
          <Image
            src={imageUrl}
            alt={exercise.name}
            width={300}
            height={200}
            className="w-full h-48 object-cover"
            unoptimized
            onError={() => {
              setError("Failed to load image");
              setImageUrl(null);
              toast.error("Image failed to load");
            }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}

