"use server";
import { cookies } from "next/headers";

const MEALDB_BASE = "https://www.themealdb.com/api/json/v1/1";

async function getVegetarianMealIds() {
  try {
    const [vegRes, veganRes] = await Promise.all([
      fetch(`${MEALDB_BASE}/filter.php?c=Vegetarian`, {
        next: { revalidate: 86400 },
      }),
      fetch(`${MEALDB_BASE}/filter.php?c=Vegan`, {
        next: { revalidate: 86400 },
      }),
    ]);

    const vegData = await vegRes.json();
    const veganData = await veganRes.json();

    const safeIds = new Set();

    vegData.meals?.forEach((meal) => safeIds.add(meal.idMeal));
    veganData.meals?.forEach((meal) => safeIds.add(meal.idMeal));

    return safeIds;
  } catch (error) {
    console.error("Error fetching vegetarian meal IDs:", error);
    return new Set();
  }
}

// Get random recipe of the day
export async function getRecipeOfTheDay() {
  try {
    const cookieStore = await cookies();
    const isVegetarian = cookieStore.get("vegMode")?.value === "true";

    if (isVegetarian) {
      const vegRes = await fetch(
        `${MEALDB_BASE}/filter.php?c=Vegetarian`,
        { next: { revalidate: 86400 } }
      );

      const vegData = await vegRes.json();

      if (!vegData.meals?.length) {
        throw new Error("No vegetarian recipes found");
      }

      const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
      const mealOfTheDay = vegData.meals[dayIndex % vegData.meals.length];

      const detailRes = await fetch(
        `${MEALDB_BASE}/lookup.php?i=${mealOfTheDay.idMeal}`,
        { next: { revalidate: 86400 } } // Cache the recipe details for 24 hours!
      );

      const detailData = await detailRes.json();

      return {
        success: true,
        recipe: detailData.meals[0],
      };
    }

    const response = await fetch(`${MEALDB_BASE}/random.php`, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      throw new Error("Failed to fetch recipe of the day");
    }

    const data = await response.json();
    return {
      success: true,
      recipe: data.meals[0],
    };
  } catch (error) {
    console.error("Error fetching recipe of the day:", error);
    throw new Error(error.message || "Failed to load recipe");
  }
}

// Get all categories
export async function getCategories() {
  try {
    const cookieStore = await cookies();
    const isVegetarian = cookieStore.get("vegMode")?.value === "true";

    const response = await fetch(`${MEALDB_BASE}/list.php?c=list`, {
      next: { revalidate: 604800 }, // Cache for 1 week (categories rarely change)
    });

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    const data = await response.json();
    
    let categories = data.meals || [];
    if (isVegetarian) {
      const nonVegetarianCategories = [
        "Beef",
        "Chicken",
        "Lamb",
        "Pork",
        "Seafood",
        "Goat",
      ];
      categories = categories.filter(
        (category) =>
          !nonVegetarianCategories.includes(category.strCategory)
      );
    }
    return {
      success: true,
      categories,
    };
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw new Error(error.message || "Failed to load categories");
  }
}

// Get all areas/cuisines
export async function getAreas() {
  try {
    const response = await fetch(`${MEALDB_BASE}/list.php?a=list`, {
      next: { revalidate: 604800 }, // Cache for 1 week
    });

    if (!response.ok) {
      throw new Error("Failed to fetch areas");
    }

    const data = await response.json();
    return {
      success: true,
      areas: data.meals || [],
    };
  } catch (error) {
    console.error("Error fetching areas:", error);
    throw new Error(error.message || "Failed to load areas");
  }
}

// Get meals by category
export async function getMealsByCategory(category) {
  try {
    const cookieStore = await cookies();
    const isVegetarian = cookieStore.get("vegMode")?.value === "true";

    const response = await fetch(`${MEALDB_BASE}/filter.php?c=${category}`, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      throw new Error("Failed to fetch meals");
    }

    const data = await response.json();

    let meals = data.meals || [];
    if (
      isVegetarian &&
      category !== "Vegetarian" &&
      category !== "Vegan"
    ) {
      const vegIds = await getVegetarianMealIds();

      meals = meals.filter((meal) =>
        vegIds.has(meal.idMeal)
      );
    }

    return {
      success: true,
      meals,
      category,
    };
  } catch (error) {
    console.error("Error fetching meals by category:", error);
    throw new Error(error.message || "Failed to load meals");
  }
}

// Get meals by area
export async function getMealsByArea(area) {
  try {
    const cookieStore = await cookies();
    const isVegetarian = cookieStore.get("vegMode")?.value === "true";

    const response = await fetch(`${MEALDB_BASE}/filter.php?a=${area}`, {
      next: { revalidate: 86400 }, // Cache for 24 hours
    });

    if (!response.ok) {
      throw new Error("Failed to fetch meals");
    }

    const data = await response.json();

    let meals = data.meals || [];

    if (isVegetarian) {
      const vegIds = await getVegetarianMealIds();

      meals = meals.filter((meal) =>
        vegIds.has(meal.idMeal)
      );
    }

    return {
      success: true,
      meals,
      area,
    };
  } catch (error) {
    console.error("Error fetching meals by area:", error);
    throw new Error(error.message || "Failed to load meals");
  }
}
