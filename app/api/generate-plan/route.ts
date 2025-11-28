import { NextRequest, NextResponse } from "next/server";
import { UserDetails } from "@/store/planStore";

export async function POST(request: NextRequest) {
  let userDetails: UserDetails;
  
  try {
    userDetails = await request.json();
  } catch (error) {
    console.error("Error parsing request:", error);
    return NextResponse.json(
      { error: "Invalid request data" },
      { status: 400 }
    );
  }

  // Use OpenAI API (fallback to mock if no API key)
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    // Return mock data for development
    return NextResponse.json(generateMockPlan(userDetails));
  }

  try {
    const prompt = createPrompt(userDetails);
    
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are an expert fitness coach and nutritionist. Generate detailed, personalized workout and diet plans in JSON format.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("OpenAI API error:", errorData);
      throw new Error("OpenAI API error");
    }

    const data = await response.json();
    
    // Handle potential parsing errors
    try {
      const content = JSON.parse(data.choices[0].message.content);
      return NextResponse.json(content);
    } catch (parseError) {
      console.error("Error parsing OpenAI response:", parseError);
      // Fallback to mock data if parsing fails
      return NextResponse.json(generateMockPlan(userDetails));
    }
  } catch (error) {
    console.error("Error generating plan:", error);
    // Fallback to mock data on any error
    return NextResponse.json(generateMockPlan(userDetails));
  }
}

function createPrompt(userDetails: UserDetails): string {
  return `Create a personalized fitness plan for:
- Name: ${userDetails.name}
- Age: ${userDetails.age}, Gender: ${userDetails.gender}
- Height: ${userDetails.height}cm, Weight: ${userDetails.weight}kg
- Goal: ${userDetails.fitnessGoal}
- Level: ${userDetails.fitnessLevel}
- Location: ${userDetails.workoutLocation}
- Diet: ${userDetails.dietaryPreferences}
${userDetails.medicalHistory ? `- Medical: ${userDetails.medicalHistory}` : ""}
${userDetails.stressLevel ? `- Stress: ${userDetails.stressLevel}` : ""}

Return a JSON object with this exact structure:
{
  "workoutPlan": {
    "dailyRoutines": [
      {
        "day": "Day 1 - Monday",
        "exercises": [
          {
            "name": "Exercise Name",
            "sets": "3",
            "reps": "12",
            "rest": "60 seconds"
          }
        ]
      }
    ]
  },
  "dietPlan": {
    "meals": {
      "breakfast": "detailed breakfast description",
      "lunch": "detailed lunch description",
      "dinner": "detailed dinner description",
      "snacks": "detailed snacks description"
    }
  },
  "tips": {
    "lifestyle": ["tip 1", "tip 2", "tip 3"],
    "posture": ["tip 1", "tip 2"],
    "motivation": ["quote 1", "quote 2", "quote 3"]
  }
}

Generate a complete 7-day workout plan with 4-6 exercises per day. Make it realistic and tailored to the user's profile.`;
}

function generateMockPlan(userDetails: UserDetails) {
  return {
    workoutPlan: {
      dailyRoutines: [
        {
          day: "Day 1 - Monday (Upper Body)",
          exercises: [
            { name: "Push-ups", sets: "3", reps: "12-15", rest: "60 seconds" },
            { name: "Dumbbell Rows", sets: "3", reps: "10-12", rest: "60 seconds" },
            { name: "Shoulder Press", sets: "3", reps: "10", rest: "45 seconds" },
            { name: "Bicep Curls", sets: "3", reps: "12", rest: "45 seconds" },
          ],
        },
        {
          day: "Day 2 - Tuesday (Lower Body)",
          exercises: [
            { name: "Squats", sets: "4", reps: "12-15", rest: "90 seconds" },
            { name: "Lunges", sets: "3", reps: "10 each leg", rest: "60 seconds" },
            { name: "Deadlifts", sets: "3", reps: "8-10", rest: "90 seconds" },
            { name: "Calf Raises", sets: "3", reps: "15", rest: "30 seconds" },
          ],
        },
        {
          day: "Day 3 - Wednesday (Rest Day)",
          exercises: [
            { name: "Light Walking", sets: "1", reps: "30 minutes", rest: "N/A" },
            { name: "Stretching", sets: "1", reps: "15 minutes", rest: "N/A" },
          ],
        },
        {
          day: "Day 4 - Thursday (Full Body)",
          exercises: [
            { name: "Burpees", sets: "3", reps: "10", rest: "60 seconds" },
            { name: "Mountain Climbers", sets: "3", reps: "20", rest: "45 seconds" },
            { name: "Plank", sets: "3", reps: "30-60 seconds", rest: "60 seconds" },
            { name: "Jumping Jacks", sets: "3", reps: "20", rest: "30 seconds" },
          ],
        },
        {
          day: "Day 5 - Friday (Cardio & Core)",
          exercises: [
            { name: "Running/Jogging", sets: "1", reps: "20-30 minutes", rest: "N/A" },
            { name: "Crunches", sets: "3", reps: "15-20", rest: "45 seconds" },
            { name: "Leg Raises", sets: "3", reps: "12", rest: "45 seconds" },
            { name: "Russian Twists", sets: "3", reps: "20", rest: "45 seconds" },
          ],
        },
        {
          day: "Day 6 - Saturday (Upper Body)",
          exercises: [
            { name: "Pull-ups/Assisted Pull-ups", sets: "3", reps: "8-10", rest: "90 seconds" },
            { name: "Dips", sets: "3", reps: "10-12", rest: "60 seconds" },
            { name: "Lateral Raises", sets: "3", reps: "12", rest: "45 seconds" },
            { name: "Tricep Extensions", sets: "3", reps: "12", rest: "45 seconds" },
          ],
        },
        {
          day: "Day 7 - Sunday (Active Recovery)",
          exercises: [
            { name: "Yoga/Stretching", sets: "1", reps: "30 minutes", rest: "N/A" },
            { name: "Light Walk", sets: "1", reps: "20 minutes", rest: "N/A" },
          ],
        },
      ],
    },
    dietPlan: {
      meals: {
        breakfast: userDetails.dietaryPreferences === "veg"
          ? "Oatmeal with fruits and nuts, Greek yogurt, and a glass of orange juice"
          : userDetails.dietaryPreferences === "vegan"
          ? "Smoothie bowl with banana, berries, chia seeds, and almond milk"
          : "Scrambled eggs with whole grain toast, avocado, and a side of berries",
        lunch: userDetails.dietaryPreferences === "veg"
          ? "Quinoa salad with mixed vegetables, chickpeas, and olive oil dressing"
          : userDetails.dietaryPreferences === "vegan"
          ? "Lentil curry with brown rice and steamed vegetables"
          : "Grilled chicken breast with sweet potato and steamed broccoli",
        dinner: userDetails.dietaryPreferences === "veg"
          ? "Stir-fried tofu with vegetables and brown rice"
          : userDetails.dietaryPreferences === "vegan"
          ? "Roasted vegetables with hummus and whole grain pita"
          : "Baked salmon with quinoa and roasted vegetables",
        snacks: "Mixed nuts, apple with peanut butter, or protein smoothie",
      },
    },
    tips: {
      lifestyle: [
        "Get 7-9 hours of quality sleep each night",
        "Stay hydrated - drink at least 8 glasses of water daily",
        "Take breaks every hour if you have a desk job",
        "Practice stress management techniques like meditation",
      ],
      posture: [
        "Keep your back straight during all exercises",
        "Engage your core muscles throughout workouts",
        "Maintain proper form over lifting heavier weights",
        "Stretch regularly to improve flexibility",
      ],
      motivation: [
        "Progress, not perfection. Every workout counts!",
        "Your body can do it. It's your mind you need to convince.",
        "The only bad workout is the one that didn't happen.",
        "You're stronger than you think, and you're getting stronger every day.",
      ],
    },
  };
}

