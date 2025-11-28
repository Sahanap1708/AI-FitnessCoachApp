export async function generateExerciseImage(exerciseName: string): Promise<string> {
  try {
    const response = await fetch("/api/generate-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: `Realistic professional gym exercise photo: ${exerciseName}. High quality, well-lit, showing proper form.`,
        type: "exercise",
      }),
    });

    const data = await response.json();
    
    // Even if response is not ok, check if we got a fallback imageUrl
    if (data.imageUrl) {
      return data.imageUrl;
    }
    
    if (!response.ok) {
      console.error("API Error:", data.error || "Unknown error");
      // Return a fallback image instead of throwing
      return "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop";
    }
    
    throw new Error(data.error || "No image URL returned");
  } catch (error: any) {
    console.error("Error in generateExerciseImage:", error);
    // Always return a fallback image instead of throwing
    return "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop";
  }
}

// Helper function to get a relevant fallback image based on meal description content
function getMealFallbackImage(description: string, mealType?: string): string {
  const desc = description.toLowerCase();
  
  // Specific food items - check these first for most accurate matches
  
  // Oatmeal / Porridge
  if (desc.includes("oatmeal") || desc.includes("porridge")) {
    return "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400&h=300&fit=crop";
  }
  
  // Eggs (scrambled, boiled, etc.)
  if (desc.includes("egg") && !desc.includes("vegetable")) {
    return "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop";
  }
  
  // Yogurt / Greek yogurt
  if (desc.includes("yogurt") || desc.includes("greek yogurt")) {
    return "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop";
  }
  
  // Smoothie / Smoothie bowl
  if (desc.includes("smoothie")) {
    return "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop";
  }
  
  // Salad (any type)
  if (desc.includes("salad")) {
    if (desc.includes("chicken")) {
      return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop";
    }
    return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop";
  }
  
  // Quinoa
  if (desc.includes("quinoa")) {
    return "https://images.unsplash.com/photo-1512058564366-18510b2e7de6?w=400&h=300&fit=crop";
  }
  
  // Chicken (grilled, baked, etc.)
  if (desc.includes("chicken") && !desc.includes("salad")) {
    return "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop";
  }
  
  // Salmon / Fish
  if (desc.includes("salmon") || desc.includes("fish")) {
    return "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
  }
  
  // Tofu
  if (desc.includes("tofu")) {
    return "https://images.unsplash.com/photo-1611765083444-a3ce30f1c885?w=400&h=300&fit=crop";
  }
  
  // Curry
  if (desc.includes("curry")) {
    return "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop";
  }
  
  // Rice dishes
  if (desc.includes("rice") && !desc.includes("quinoa")) {
    return "https://images.unsplash.com/photo-1516684669130-de6e7ce14b26?w=400&h=300&fit=crop";
  }
  
  // Nuts / Trail mix
  if (desc.includes("nuts") || desc.includes("almond") || desc.includes("walnut")) {
    return "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&h=300&fit=crop";
  }
  
  // Apple / Fruits
  if (desc.includes("apple") || (desc.includes("fruit") && !desc.includes("smoothie"))) {
    return "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=400&h=300&fit=crop";
  }
  
  // Roasted vegetables
  if (desc.includes("roasted") && desc.includes("vegetable")) {
    return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop";
  }
  
  // Stir-fried
  if (desc.includes("stir-fried") || desc.includes("stir fried")) {
    return "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop";
  }
  
  // Hummus
  if (desc.includes("hummus")) {
    return "https://images.unsplash.com/photo-1571155329549-32b8198be827?w=400&h=300&fit=crop";
  }
  
  // Pita / Bread
  if (desc.includes("pita") || desc.includes("bread") || desc.includes("toast")) {
    return "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop";
  }
  
  // Protein smoothie / shake
  if (desc.includes("protein") && desc.includes("smoothie")) {
    return "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop";
  }
  
  // Baked / Grilled dishes (common for dinner)
  if (desc.includes("baked") || desc.includes("grilled")) {
    if (desc.includes("salmon") || desc.includes("fish")) {
      return "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
    }
    if (desc.includes("chicken")) {
      return "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop";
    }
    return "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop";
  }
  
  // Vegetables (common in dinner)
  if (desc.includes("vegetable") && !desc.includes("roasted") && !desc.includes("stir")) {
    return "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop";
  }
  
  // Sweet potato / Potatoes
  if (desc.includes("sweet potato") || desc.includes("potato")) {
    return "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop";
  }
  
  // Broccoli
  if (desc.includes("broccoli")) {
    return "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=400&h=300&fit=crop";
  }
  
  // Pasta
  if (desc.includes("pasta") || desc.includes("spaghetti")) {
    return "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop";
  }
  
  // Soup
  if (desc.includes("soup")) {
    return "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop";
  }
  
  // Fallback based on meal type if no specific food found
  if (mealType?.toLowerCase().includes("breakfast")) {
    return "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&h=300&fit=crop";
  }
  
  if (mealType?.toLowerCase().includes("lunch")) {
    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop";
  }
  
  if (mealType?.toLowerCase().includes("dinner")) {
    // Better dinner fallback image
    return "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop";
  }
  
  if (mealType?.toLowerCase().includes("snack")) {
    return "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop";
  }
  
  // Default healthy food image
  return "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop";
}

export async function generateMealImage(mealDescription: string, mealType?: string): Promise<string> {
  try {
    const response = await fetch("/api/generate-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: `Professional food photography: ${mealDescription}. High quality, appetizing, well-lit, restaurant style.`,
        type: "meal",
      }),
    });

    const data = await response.json();
    
    // Even if response is not ok, check if we got a fallback imageUrl
    if (data.imageUrl && !data.imageUrl.includes("unsplash") && !data.imageUrl.includes("placeholder")) {
      return data.imageUrl;
    }
    
    if (!response.ok) {
      console.error("API Error:", data.error || "Unknown error");
      // Return a relevant fallback image based on meal type
      return getMealFallbackImage(mealDescription, mealType);
    }
    
    // If we got an unsplash/placeholder image, use a better one based on meal type
    if (data.imageUrl && (data.imageUrl.includes("unsplash") || data.imageUrl.includes("placeholder"))) {
      return getMealFallbackImage(mealDescription, mealType);
    }
    
    throw new Error(data.error || "No image URL returned");
  } catch (error: any) {
    console.error("Error in generateMealImage:", error);
    // Always return a relevant fallback image instead of throwing
    return getMealFallbackImage(mealDescription, mealType);
  }
}

