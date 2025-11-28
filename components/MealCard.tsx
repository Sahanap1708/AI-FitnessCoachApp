"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { generateMealImage } from "@/lib/imageGeneration";
import Image from "next/image";
import { Loader2, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

interface MealCardProps {
  meal: string;
  description: string;
}

export default function MealCard({ meal, description }: MealCardProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageClick = async () => {
    if (imageUrl || loadingImage) return;
    setLoadingImage(true);
    setError(null);
    try {
      const url = await generateMealImage(description, meal);
      if (url) {
        // Check if it's a placeholder or actual image
        if (url.includes("placeholder") || url.includes("unsplash")) {
          // Still set the image, but show a message
          setImageUrl(url);
          toast("Using placeholder image. Add OpenAI API key for AI-generated images.", {
            icon: "ℹ️",
            duration: 3000,
          });
        } else {
          setImageUrl(url);
          toast.success("Image generated!");
        }
      } else {
        throw new Error("No image URL returned");
      }
    } catch (error: any) {
      console.error("Error generating image:", error);
      // Use a fallback image based on meal type
      const fallbackUrl = await generateMealImage(description, meal);
      setImageUrl(fallbackUrl);
      toast.error(error.message || "Failed to generate image. Using placeholder.");
      setError(null); // Don't show error, just use placeholder
    } finally {
      setLoadingImage(false);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 dark:from-gray-700 dark:via-gray-750 dark:to-gray-800 rounded-2xl p-6 cursor-pointer border border-green-200 dark:border-gray-600 shadow-lg hover:shadow-2xl transition-all duration-300 group"
      onClick={handleImageClick}
    >
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
        {meal}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{description}</p>
      {loadingImage && (
        <div className="flex flex-col items-center justify-center py-8">
          <Loader2 className="w-8 h-8 animate-spin text-green-600 mb-2" />
          <p className="text-sm text-gray-500 dark:text-gray-400">Generating image...</p>
        </div>
      )}
      {error && !loadingImage && (
        <div className="flex flex-col items-center justify-center py-8">
          <AlertCircle className="w-8 h-8 text-red-500 mb-2" />
          <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
          <button
            onClick={handleImageClick}
            className="mt-2 px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 transition-colors"
          >
            Try Again
          </button>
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
            alt={meal}
            width={300}
            height={200}
            className="w-full h-48 object-cover"
            unoptimized
            onError={async (e) => {
              console.error("Image load error:", e);
              // Try a fallback image based on meal type
              try {
                const { generateMealImage } = await import("@/lib/imageGeneration");
                const fallbackUrl = await generateMealImage(description, meal);
                if (imageUrl !== fallbackUrl && fallbackUrl) {
                  setImageUrl(fallbackUrl);
                  toast.error("Image failed to load, using fallback");
                } else {
                  // Use a generic dinner image if all else fails
                  const genericDinner = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop";
                  setImageUrl(genericDinner);
                }
              } catch (err) {
                // Use a generic dinner image as last resort
                const genericDinner = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop";
                setImageUrl(genericDinner);
              }
            }}
          />
        </motion.div>
      )}
      {!imageUrl && !loadingImage && !error && (
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 italic">
            Click to generate image
          </p>
        </div>
      )}
    </motion.div>
  );
}

