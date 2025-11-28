import { UserDetails, GeneratedPlan } from "@/store/planStore";

export async function generatePlan(userDetails: UserDetails): Promise<GeneratedPlan> {
  try {
    const response = await fetch("/api/generate-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userDetails),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("API Error:", errorText);
      throw new Error(`Failed to generate plan: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Validate the response structure
    if (!data.workoutPlan || !data.dietPlan || !data.tips) {
      throw new Error("Invalid plan structure received");
    }

    return data;
  } catch (error) {
    console.error("Error in generatePlan:", error);
    throw error;
  }
}

