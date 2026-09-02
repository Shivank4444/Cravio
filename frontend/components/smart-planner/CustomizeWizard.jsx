"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import PeopleStep from "./PeopleStep";
import GoalStep from "./GoalStep";
import MoodStep from "./MoodStep";
import DietaryStep from "./DietaryStep";
import WellnessStep from "./WellnessStep";
import BudgetStep from "./BudgetStep";
import CookingStep from "./CookingStep";
import PantryStep from "./PantryStep";

const TOTAL_STEPS = 8;

export default function CustomizeWizard() {
  // Controls which question is currently visible
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();
  
  // Stores ALL user answers
  const [preferences, setPreferences] = useState({
    // STEP 1 - People
    servings: 1,

    // STEP 2 - Goals
    goals: [],

    // STEP 3 - Mood
    mood: [],

    // STEP 4 - Dietary
    dietaryPreference: "none",
    allergies: [],
    dislikes: [],

    // STEP 5 - Wellness
    wellnessGoals: [],

    // STEP 6 - Budget
    budget: {
      amount: "",
      type: "meal",
    },

    // STEP 7 - Cooking
    cookingTime: "",
    cookingDifficulty: "",

    // STEP 8 - Pantry
    usePantry: false,
    prioritizePantry: false,
    prioritizeExpiring: false,
  });

  // Update any part of preferences
  const updatePreferences = (newData) => {
    setPreferences((previous) => ({
      ...previous,
      ...newData,
    }));
  };

  // Move to next step
  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((previous) => previous + 1);
    }
  };

  // Move to previous step
  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((previous) => previous - 1);
    }
  };

  // Final submit
  const handleSubmit = () => {
  sessionStorage.setItem(
    "smartPlanPreferences",
    JSON.stringify(preferences)
  );

  router.push("/planner/recipe");
};

  // Progress percentage
  const progressPercentage =
    (currentStep / TOTAL_STEPS) * 100;

  // Render the correct survey step
  const renderStep = () => {
    switch (currentStep) {
      // STEP 1 - PEOPLE
      case 1:
        return (
          <PeopleStep
            value={preferences.servings}
            onChange={(servings) =>
              updatePreferences({ servings })
            }
          />
        );

      // STEP 2 - GOALS
      case 2:
        return (
          <GoalStep
            value={preferences.goals}
            onChange={(goals) =>
              updatePreferences({ goals })
            }
          />
        );

      // STEP 3 - MOOD
      case 3:
        return (
          <MoodStep
            value={preferences.mood}
            onChange={(mood) =>
              updatePreferences({ mood })
            }
          />
        );

      // STEP 4 - DIETARY
      case 4:
        return (
          <DietaryStep
            dietaryPreference={
              preferences.dietaryPreference
            }
            allergies={preferences.allergies}
            dislikes={preferences.dislikes}
            onChange={updatePreferences}
          />
        );

      // STEP 5 - WELLNESS
      case 5:
        return (
          <WellnessStep
            value={preferences.wellnessGoals}
            onChange={(wellnessGoals) =>
              updatePreferences({ wellnessGoals })
            }
          />
        );

      // STEP 6 - BUDGET
      case 6:
        return (
          <BudgetStep
            budget={preferences.budget}
            onChange={(budget) =>
              updatePreferences({ budget })
            }
          />
        );

      // STEP 7 - COOKING
      case 7:
        return (
          <CookingStep
            cookingTime={preferences.cookingTime}
            cookingDifficulty={
              preferences.cookingDifficulty
            }
            onChange={updatePreferences}
          />
        );

      // STEP 8 - PANTRY
      case 8:
        return (
          <PantryStep
            usePantry={preferences.usePantry}
            prioritizePantry={
              preferences.prioritizePantry
            }
            prioritizeExpiring={
              preferences.prioritizeExpiring
            }
            onChange={updatePreferences}
          />
        );

      default:
        return null;
    }
  };

  return (
  <div className="min-h-screen bg-muted/30 px-3 py-4 md:px-6 md:py-6">
    <div className="mx-auto w-full max-w-6xl">

      {/* MOBILE HEADER */}
      <div className="mb-4 lg:hidden">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <p className="mt-5 text-xs font-medium text-orange-500">
              SMART PLANNER
            </p>

            <h1 className="mt-1 text-xl font-bold">
              Build Your Perfect Meal
            </h1>
          </div>

          <span className="text-sm font-semibold text-muted-foreground">
            {currentStep}/{TOTAL_STEPS}
          </span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-orange-500 transition-all duration-300"
            style={{
              width: `${progressPercentage}%`,
            }}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-background shadow-sm lg:grid lg:grid-cols-[240px_1fr]">

        {/* DESKTOP SIDEBAR */}
        <aside className="hidden border-r bg-muted/30 p-6 lg:block">

          <div className="mb-8">
            <p className="text-xs font-semibold tracking-wider text-orange-500">
              SMART PLANNER
            </p>

            <h1 className="mt-2 text-xl font-bold">
              Build Your Perfect Meal
            </h1>

            <p className="mt-2 text-sm text-muted-foreground">
              Tell Cravio what matters to you.
            </p>
          </div>

          {/* STEP LIST */}
          <div className="space-y-2">
            {[
              "People",
              "Goals",
              "Mood",
              "Dietary",
              "Wellness",
              "Budget",
              "Cooking",
              "Pantry",
            ].map((step, index) => {
              const stepNumber = index + 1;
              const isActive = currentStep === stepNumber;
              const isCompleted = currentStep > stepNumber;

              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => setCurrentStep(stepNumber)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                    isActive
                      ? "bg-orange-500 font-semibold text-white shadow-sm"
                      : isCompleted
                      ? "text-orange-600 hover:bg-orange-50"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      isActive
                        ? "bg-white text-orange-500"
                        : isCompleted
                        ? "bg-orange-100 text-orange-600"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isCompleted ? "✓" : stepNumber}
                  </span>

                  {step}
                </button>
              );
            })}
          </div>

          {/* SIDEBAR PROGRESS */}
          <div className="mt-8">
            <div className="mb-2 flex justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span>{Math.round(progressPercentage)}%</span>
            </div>

            <div className="h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-orange-500 transition-all duration-300"
                style={{
                  width: `${progressPercentage}%`,
                }}
              />
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex min-h-[600px] flex-col p-5 md:p-8 lg:p-10">

          {/* STEP INDICATOR */}
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Step {currentStep} of {TOTAL_STEPS}
              </p>
            </div>

            <span className="hidden rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-600 sm:block">
              Smart Meal Setup
            </span>
          </div>

          {/* QUESTION */}
          <div className="flex-1">
            {renderStep()}
          </div>

          {/* NAVIGATION */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t pt-5">

            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`rounded-lg border px-5 py-2.5 font-medium transition ${
                currentStep === 1
                  ? "cursor-not-allowed opacity-40"
                  : "hover:bg-muted"
              }`}
            >
              ← Back
            </button>

            {currentStep === TOTAL_STEPS ? (
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-lg bg-orange-500 px-6 py-2.5 font-semibold text-white transition hover:bg-orange-600"
              >
                ✨ Generate Meal Plan
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-orange-500 px-6 py-2.5 font-semibold text-white transition hover:bg-orange-600"
              >
                Continue →
              </button>
            )}

          </div>

        </main>
      </div>
    </div>
  </div>
);
}