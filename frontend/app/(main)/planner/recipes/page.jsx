"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Clock,
  Users,
  ChefHat,
  ArrowLeft,
  Sparkles,
  TrendingUp,
  Package,
  Loader2,
} from "lucide-react";
import { generateSmartPlan } from "@/actions/smartplanner.actions";

export default function SmartPlanRecipesPage() {
  const router = useRouter();

  const [recipes, setRecipes] = useState([]);
  const [preferences, setPreferences] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const savedRecipes = sessionStorage.getItem("smartPlannerRecipes");
    const savedPreferences = sessionStorage.getItem("smartPlanPreferences");

    if (!savedRecipes) {
      router.push("/planner");
      return;
    }

    try {
      setRecipes(JSON.parse(savedRecipes));

      if (savedPreferences) {
        setPreferences(JSON.parse(savedPreferences));
      }
    } catch (error) {
      console.error("Failed to load Smart Plan:", error);
      router.push("/planner");
    }
  }, [router]);

  const handleGetNewSuggestions = async () => {
    if (!preferences) return;
    
    setIsGenerating(true);
    
    try {
      // Pass the current recipe titles to avoid duplicating them
      const existingTitles = recipes.map((recipe) => recipe.title);
      
      const data = await generateSmartPlan(preferences, existingTitles);

      if (data.success && data.recipes) {
        setRecipes(data.recipes);
        sessionStorage.setItem("smartPlannerRecipes", JSON.stringify(data.recipes));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        console.error(data.error || "Failed to generate recipes");
      }
    } catch (error) {
      console.error("Failed to fetch new suggestions:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!recipes.length) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50">
        <p className="text-muted-foreground">Loading your recipe plan...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 px-4 py-8 md:px-6 md:py-10">
      <div className="mx-auto w-full max-w-6xl">
        {/* BACK BUTTON */}
        <button
          type="button"
          onClick={() => router.push("/planner")}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-orange-600"
        >
          <ArrowLeft size={18} />
          Back to Smart Planner
        </button>

        {/* HEADER */}
        <div className="mb-10 flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-orange-200 bg-orange-50">
            <Sparkles size={30} className="text-orange-600" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-stone-900 md:text-4xl">
              Your Smart Recipe Plan
            </h1>

            <p className="mt-1 text-base text-stone-600 md:text-lg">
              AI-powered recipe suggestions based on your preferences
            </p>
          </div>
        </div>

        {/* PREFERENCE SUMMARY */}
        {preferences && (
          <div className="mb-5 border border-stone-200 bg-white p-5">
            <div className="flex items-start gap-3">
              <Package size={22} className="mt-0.5 text-orange-600" />

              <div>
                <h2 className="font-bold text-stone-900">
                  Built Around Your Preferences
                </h2>

                <div className="mt-3 flex flex-wrap gap-2">
                  {preferences.goals?.map((goal) => (
                    <span
                      key={goal}
                      className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm text-orange-700"
                    >
                      {goal}
                    </span>
                  ))}

                  {preferences.mood?.map((mood) => (
                    <span
                      key={mood}
                      className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-sm text-stone-700"
                    >
                      {mood}
                    </span>
                  ))}

                  {preferences.dietaryPreference && preferences.dietaryPreference !== "none" && (
                    <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm text-green-700">
                      {preferences.dietaryPreference}
                    </span>
                  )}

                  {preferences.wellnessGoals?.map((goal) => (
                    <span
                      key={goal}
                      className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm text-green-700"
                    >
                      {goal}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* RECIPE HEADING */}
        <div className="mb-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <TrendingUp size={24} className="text-[#4f9449]" />

            <div>
              <h2 className="text-2xl font-bold text-stone-900">
                Recipe Suggestions
              </h2>

              <p className="mt-1 text-stone-600">
                Personalized recommendations created specifically for you.
              </p>
            </div>
          </div>

          <div className="shrink-0 rounded-full border-2 border-stone-700 px-4 py-1 text-sm font-bold text-stone-800">
            {recipes.length} RECIPES
          </div>
        </div>

        {/* RECIPE GRID */}
        <div className="grid gap-6 lg:grid-cols-2">
          {recipes.map((recipe, index) => (
            <div
              key={`${recipe.title}-${index}`}
              className="flex flex-col overflow-hidden border border-stone-200 bg-white"
            >
              {/* CARD CONTENT */}
              <div className="flex-1 p-5">
                {/* TOP ROW */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                      {recipe.cuisine}
                    </span>

                    <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-xs font-medium text-stone-700">
                      {recipe.category}
                    </span>
                  </div>

                  {/* MATCH PERCENTAGE */}
                  {typeof recipe.matchPercentage === "number" && (
                    <div className="text-right">
                      <div className="inline-block rounded-full bg-[#4f9449] px-3 py-1 text-base font-bold text-white">
                        {recipe.matchPercentage}%
                      </div>

                      <p className="mt-1 text-xs text-stone-500">Match</p>
                    </div>
                  )}
                </div>

                {/* TITLE */}
                <h3 className="mt-5 font-serif text-xl font-bold leading-tight text-stone-900 md:text-2xl">
                  {recipe.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-3 text-base leading-6 text-stone-600">
                  {recipe.description}
                </p>

                {/* TIME + SERVINGS */}
                <div className="mt-5 flex flex-wrap gap-5 text-sm text-stone-600">
                  <div className="flex items-center gap-2">
                    <Clock size={17} />
                    {recipe.totalTime} mins
                  </div>

                  <div className="flex items-center gap-2">
                    <Users size={17} />
                    {recipe.servings} servings
                  </div>
                </div>

                {/* MISSING INGREDIENTS */}
                <div className="mt-4 border border-orange-100 bg-orange-50/40 p-4">
                  <p className="mb-3 text-sm font-semibold text-stone-800">
                    You&apos;ll need:
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {recipe.missingIngredients
                      ?.slice(0, 5)
                      .map((ingredient, ingredientIndex) => (
                        <span
                          key={ingredientIndex}
                          className="rounded-full border border-orange-200 bg-white px-3 py-1 text-sm text-orange-700"
                        >
                          {ingredient}
                        </span>
                      ))}

                    {recipe.missingIngredients?.length === 0 && (
                      <span className="text-sm font-medium text-[#4f9449]">
                        ✓ You have everything you need!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* CARD FOOTER */}
              <div className="border-t border-stone-200 bg-stone-50 p-4">
                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#4f9449] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#43803e]"
                  onClick={() => {
                    sessionStorage.setItem(
                      "selectedSmartRecipe",
                      JSON.stringify(recipe)
                    );

                    sessionStorage.setItem(
                      "smartPlanPreferences",
                      JSON.stringify(preferences)
                    );

                    router.push(
                      `/recipe?cook=${encodeURIComponent(
                        recipe.title
                      )}&smart=true`
                    );
                  }}
                >
                  <ChefHat size={17} />
                  View Full Recipe
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* GET NEW SUGGESTIONS */}
        <div className="mt-10 flex justify-center pb-10">
          <button
            type="button"
            onClick={handleGetNewSuggestions}
            disabled={isGenerating}
            className="flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 shadow-sm transition hover:border-orange-500 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isGenerating ? (
              <Loader2 size={16} className="animate-spin text-orange-500" />
            ) : (
              <Sparkles size={16} className="text-stone-500" />
            )}
            {isGenerating ? "Generating New Ideas..." : "Get New Suggestions"}
          </button>
        </div>

      </div>
    </div>
  );
}