"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import RecipeGrid from "@/components/RecipeGrid";
import { getMealsByCategory } from "@/actions/mealdb.actions";

export default function CategoryRecipesPage() {
  const params = useParams();
  const category = params.category;

  const [isVegMode, setIsVegMode] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Read the cookie securely on the client side
    setIsVegMode(document.cookie.includes("vegMode=true"));
    setIsMounted(true);
  }, []);

  // Prevent rendering the grid (and fetching data) until we know the cookie state
  if (!isMounted) return null;

  return (
    <RecipeGrid
      type="category"
      value={category}
      fetchAction={(val) => getMealsByCategory(val, isVegMode)}
      backLink="/dashboard"
    />
  );
}
