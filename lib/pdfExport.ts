import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { GeneratedPlan, UserDetails } from "@/store/planStore";

export async function exportToPDF(plan: GeneratedPlan, userDetails: UserDetails | null) {
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  let yPos = 20;

  // Title
  pdf.setFontSize(20);
  pdf.text("AI Fitness Coach - Your Personalized Plan", pageWidth / 2, yPos, {
    align: "center",
  });
  yPos += 10;

  // User Details
  if (userDetails) {
    pdf.setFontSize(14);
    pdf.text(`Name: ${userDetails.name}`, 20, yPos);
    yPos += 7;
    pdf.text(`Age: ${userDetails.age} | Gender: ${userDetails.gender}`, 20, yPos);
    yPos += 7;
    pdf.text(
      `Height: ${userDetails.height}cm | Weight: ${userDetails.weight}kg`,
      20,
      yPos
    );
    yPos += 7;
    pdf.text(`Goal: ${userDetails.fitnessGoal}`, 20, yPos);
    yPos += 10;
  }

  // Workout Plan
  pdf.setFontSize(16);
  pdf.text("Workout Plan", 20, yPos);
  yPos += 10;

  pdf.setFontSize(12);
  plan.workoutPlan.dailyRoutines.forEach((routine) => {
    if (yPos > pageHeight - 30) {
      pdf.addPage();
      yPos = 20;
    }
    pdf.setFontSize(14);
    pdf.text(routine.day, 20, yPos);
    yPos += 7;
    pdf.setFontSize(11);
    routine.exercises.forEach((exercise) => {
      if (yPos > pageHeight - 20) {
        pdf.addPage();
        yPos = 20;
      }
      pdf.text(`${exercise.name} - Sets: ${exercise.sets}, Reps: ${exercise.reps}, Rest: ${exercise.rest}`, 25, yPos);
      yPos += 6;
    });
    yPos += 5;
  });

  // Diet Plan
  if (yPos > pageHeight - 40) {
    pdf.addPage();
    yPos = 20;
  }
  pdf.setFontSize(16);
  pdf.text("Diet Plan", 20, yPos);
  yPos += 10;
  pdf.setFontSize(12);
  pdf.text(`Breakfast: ${plan.dietPlan.meals.breakfast}`, 20, yPos);
  yPos += 7;
  pdf.text(`Lunch: ${plan.dietPlan.meals.lunch}`, 20, yPos);
  yPos += 7;
  pdf.text(`Dinner: ${plan.dietPlan.meals.dinner}`, 20, yPos);
  yPos += 7;
  pdf.text(`Snacks: ${plan.dietPlan.meals.snacks}`, 20, yPos);
  yPos += 10;

  // Tips
  if (yPos > pageHeight - 50) {
    pdf.addPage();
    yPos = 20;
  }
  pdf.setFontSize(16);
  pdf.text("AI Tips & Motivation", 20, yPos);
  yPos += 10;
  pdf.setFontSize(12);
  pdf.text("Lifestyle Tips:", 20, yPos);
  yPos += 7;
  pdf.setFontSize(11);
  plan.tips.lifestyle.forEach((tip) => {
    if (yPos > pageHeight - 20) {
      pdf.addPage();
      yPos = 20;
    }
    pdf.text(`• ${tip}`, 25, yPos);
    yPos += 6;
  });

  yPos += 5;
  pdf.setFontSize(12);
  pdf.text("Posture Tips:", 20, yPos);
  yPos += 7;
  pdf.setFontSize(11);
  plan.tips.posture.forEach((tip) => {
    if (yPos > pageHeight - 20) {
      pdf.addPage();
      yPos = 20;
    }
    pdf.text(`• ${tip}`, 25, yPos);
    yPos += 6;
  });

  yPos += 5;
  pdf.setFontSize(12);
  pdf.text("Motivation:", 20, yPos);
  yPos += 7;
  pdf.setFontSize(11);
  plan.tips.motivation.forEach((tip) => {
    if (yPos > pageHeight - 20) {
      pdf.addPage();
      yPos = 20;
    }
    pdf.text(`• ${tip}`, 25, yPos);
    yPos += 6;
  });

  pdf.save("fitness-plan.pdf");
}

