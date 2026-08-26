"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import RecipeGrid from "@/components/RecipeGrid";
import { getMealsByArea } from "@/actions/mealdb.actions";

export default function CuisineRecipesPage() {
  const params = useParams();
  const cuisine = params.cuisine;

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
      type="cuisine"
      value={cuisine}
      fetchAction={(val) => getMealsByArea(val, isVegMode)}
      backLink="/dashboard"
    />
  );
}
