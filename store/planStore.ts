import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserDetails {
  name: string;
  age: string;
  gender: string;
  height: string;
  weight: string;
  fitnessGoal: string;
  fitnessLevel: string;
  workoutLocation: string;
  dietaryPreferences: string;
  medicalHistory?: string;
  stressLevel?: string;
}

export interface WorkoutPlan {
  dailyRoutines: Array<{
    day: string;
    exercises: Array<{
      name: string;
      sets: string;
      reps: string;
      rest: string;
    }>;
  }>;
}

export interface DietPlan {
  meals: {
    breakfast: string;
    lunch: string;
    dinner: string;
    snacks: string;
  };
}

export interface AITips {
  lifestyle: string[];
  posture: string[];
  motivation: string[];
}

export interface GeneratedPlan {
  workoutPlan: WorkoutPlan;
  dietPlan: DietPlan;
  tips: AITips;
}

interface PlanState {
  userDetails: UserDetails | null;
  plan: GeneratedPlan | null;
  isLoading: boolean;
  setUserDetails: (details: UserDetails) => void;
  setPlan: (plan: GeneratedPlan) => void;
  setLoading: (loading: boolean) => void;
  clearPlan: () => void;
}

export const usePlanStore = create<PlanState>()(
  persist(
    (set) => ({
      userDetails: null,
      plan: null,
      isLoading: false,
      setUserDetails: (details) => set({ userDetails: details }),
      setPlan: (plan) => set({ plan }),
      setLoading: (loading) => set({ isLoading: loading }),
      clearPlan: () => set({ plan: null, userDetails: null }),
    }),
    {
      name: "fitness-plan-storage",
    }
  )
);

