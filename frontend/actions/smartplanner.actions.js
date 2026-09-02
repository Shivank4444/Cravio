'use server';

import { checkUser } from '@/lib/checkUser';
import { GoogleGenAI } from '@google/genai';
import { freeMealRecommendations, proTierLimit } from '@/lib/arcjet';
import { request } from '@arcjet/next';
import { cookies } from 'next/headers';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

const genAI = new GoogleGenAI(GEMINI_API_KEY);

async function getUserPantry(userId) {
  try {
    const response = await fetch(
      `${STRAPI_URL}/api/pantry-items?filters[owner][id][$eq]=${userId}`,
      {
        headers: {
          Authorization: `Bearer ${STRAPI_API_TOKEN}`,
        },
        cache: 'no-store',
      },
    );

    if (!response.ok) {
      throw new Error('Failed to fetch pantry items');
    }

    const data = await response.json();

    if (!data.data) {
      return [];
    }

    return data.data.map((item) => ({
      name: item.name,
      quantity: item.quantity || null,
      unit: item.unit || null,
    }));
  } catch (error) {
    console.error('❌ Error fetching pantry:', error);
    return [];
  }
}

function parseGeminiJSON(text) {
  try {
    const cleanText = text
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(cleanText);
  } catch (error) {
    console.error('❌ Failed to parse Gemini response:', text);
    throw new Error('Failed to generate your personalized recipe plan. Please try again.');
  }
}

export async function generateSmartPlan(preferences, existingTitles = []) {
  try {
    const user = await checkUser();

    if (!user) {
      throw new Error('User not authenticated');
    }

    const isPro = user.subscriptionTier === 'pro';
    const arcjetClient = isPro ? proTierLimit : freeMealRecommendations;
    const req = await request();

    const decision = await arcjetClient.protect(req, {
      userId: user.clerkId,
      requested: 1,
    });

    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        throw new Error(
          `AI generation limit reached. ${
            isPro ? 'Please contact support.' : 'Upgrade to Pro for more personalized plans!'
          }`,
        );
      }
      throw new Error('Request denied');
    }

    // get vegetarian mode
    const cookieStore = await cookies();
    const isVegMode = cookieStore.get('vegMode')?.value === 'true';

    // get pantry
    let pantryItems = [];
    if (preferences.usePantry) {
      pantryItems = await getUserPantry(user.id);
    }

    // prepare pantry context
    const pantryContext =
      pantryItems.length > 0
        ? pantryItems
            .map((item) => {
              let text = item.name;
              if (item.quantity) {
                text += ` (${item.quantity}${item.unit ? ` ${item.unit}` : ''})`;
              }
            })
            .join(', ')
        : 'No pantry ingredients available.';

    // build personalization context
    const personalizationContext = {
      servings: preferences.servings,
      goals: preferences.goals || [],
      mood: preferences.mood || [],
      dietaryPreference: preferences.dietaryPreference || 'none',
      allergies: preferences.allergies || [],
      dislikes: preferences.dislikes || [],
      wellnessGoals: preferences.wellnessGoals || [],
      budget: preferences.budget || {
        amount: '',
        type: 'meal',
      },
      cookingTime: preferences.cookingTime || 'flexible',
      cookingDifficulty: preferences.cookingDifficulty || 'easy',
      usePantry: preferences.usePantry || false,
      prioritizePantry: preferences.prioritizePantry || false,
      prioritizeExpiring: preferences.prioritizeExpiring || false,
      vegetarianMode: isVegMode,
    };

    console.log('🧠 Smart Planner preferences:', personalizationContext);
    console.log('🥕 Pantry context:', pantryContext);

    const vegetarianInstruction = isVegMode
      ? `
        IMPORTANT VEGETARIAN MODE:
        The user has enabled vegetarian mode.
        - Do NOT include meat.
        - Do NOT include chicken.
        - Do NOT include fish or seafood.
        - Do NOT include gelatin.
        - Do NOT include animal-based broths.
        - Do NOT include eggs.
        - Use suitable alternatives when necessary.
        `
      : '';

    const pantryInstruction =
      preferences.usePantry && pantryItems.length > 0
        ? `
        PANTRY INGREDIENTS:
        ${pantryContext}

        ${
          preferences.prioritizePantry
            ? 'Prioritize using as many pantry ingredients as reasonably possible.'
            : ''
        }
        `
        : `
        Do not rely on pantry ingredients.
        Generate the recipe based on the user's preferences.
        `;

    const avoidPreviousInstruction = existingTitles?.length > 0
      ? `
        PREVIOUSLY SUGGESTED (DO NOT REPEAT):
        The user requested NEW suggestions. You MUST NOT generate any of the following recipes or anything too similar to them:
        ${existingTitles.join(", ")}
        `
      : "";

    const prompt = `
      You are Cravio's Smart Recipe Planner and a professional chef with broad knowledge of world cuisines.

      Your task is to recommend exactly 6 REAL, ESTABLISHED, AND RECOGNIZABLE dishes that already exist in real-world cuisine.

      IMPORTANT:
      - Only select dishes that are traditionally or commonly recognized.
      - Do NOT invent new dishes.
      - Do NOT combine unrelated ingredients or cuisines to create a new dish.
      - Every recipe title must be the name of an actual dish that a person could independently search for and find.
      - Personalize an existing dish to match the user's preferences, but do not change its fundamental identity.
      - Minor adaptations are allowed for dietary restrictions, allergies, servings, budget, or ingredient availability.
      - Do not add unnecessary adjectives such as "Advanced", "Ultimate", "Special", "Perfect", or "Deluxe" to recipe titles.

      Generate exactly 6 different established dishes based on the user's preferences below.

      USER PREFERENCES:

      - Servings: ${personalizationContext.servings}
      - Food goals: ${
        personalizationContext.goals.join(", ") || "No specific goals"
      }
      - Food mood: ${
        personalizationContext.mood.join(", ") || "No specific mood"
      }
      - Dietary preference: ${personalizationContext.dietaryPreference}
      - Allergies / ingredients to avoid: ${
        personalizationContext.allergies.join(", ") || "None"
      }
      - Disliked foods: ${
        personalizationContext.dislikes.join(", ") || "None"
      }
      - Wellness preferences: ${
        personalizationContext.wellnessGoals.join(", ") || "None"
      }
      - Budget: ₹${
        personalizationContext.budget.amount || "Not specified"
      } per ${personalizationContext.budget.type}
      - Available cooking time: ${personalizationContext.cookingTime}
      - Cooking difficulty: ${personalizationContext.cookingDifficulty}

      ${vegetarianInstruction}

      ${pantryInstruction}

      ${avoidPreviousInstruction}

      Return ONLY a valid JSON object with this exact structure:

      {
        "recipes": [
          {
            "title": "Name of a real and established dish",
            "description": "Brief description of the dish and why it matches the user's preferences",
            "personalizationSummary": [
              "How this recipe matches a user preference",
              "How this recipe matches another preference",
              "How this recipe matches another preference"
            ],
            "matchPercentage": 0,
            "servings": ${personalizationContext.servings},
            "estimatedCost": {
              "amount": 0,
              "currency": "INR",
              "budgetType": "${personalizationContext.budget.type}"
            },
            "prepTime": 0,
            "cookTime": 0,
            "totalTime": 0,
            "difficulty": "easy",
            "category": "breakfast",
            "cuisine": "indian",
            "ingredients": [
              {
                "item": "ingredient name",
                "amount": "quantity with unit",
                "fromPantry": false
              }
            ],
            "missingIngredients": [
              "ingredient the user needs to buy"
            ],
            "instructions": [
              {
                "step": 1,
                "title": "Brief step title",
                "instruction": "Clear and detailed cooking instruction"
              }
            ],
            "nutrition": {
              "calories": 0,
              "protein": 0,
              "carbs": 0,
              "fat": 0,
              "fiber": 0
            },
            "substitutions": [
              {
                "original": "ingredient name",
                "alternatives": [
                  "substitute 1",
                  "substitute 2"
                ]
              }
            ],
            "wellnessNote": "Brief general food-focused note. Do not make medical claims.",
            "tips": [
              "Useful cooking tip 1",
              "Useful cooking tip 2"
            ]
          }
        ]
      }

      IMPORTANT PERSONALIZATION RULES:

      - Respect dietary preferences, allergies, and disliked foods.
      - Never include ingredients listed in allergies.
      - Respect vegetarian mode if enabled.
      - Scale ingredients for exactly ${personalizationContext.servings} servings.
      - Adapt existing dishes only when necessary to satisfy dietary restrictions, allergies, budget, or pantry availability.
      - Do not modify a dish so heavily that it becomes a different or invented dish.
      - Use pantry ingredients intelligently where they naturally fit.
      - Keep recipes within the selected cooking time and difficulty where reasonably possible.
      - Use realistic approximate costs in INR.
      - Nutrition values must be per serving.
      - Do not make medical diagnoses or treatment claims.

      RECIPE VARIETY RULES:

      - Generate exactly 6 clearly different established dishes.
      - Do not generate variations of the same dish.
      - Each recipe should ideally differ in cuisine, main ingredient, cooking method, texture, or meal style.

      - CUISINE DISTRIBUTION: Exactly 5 of the 6 dishes MUST be authentic and recognizable Indian dishes.
      - Exactly 1 of the 6 dishes MUST be from a different world cuisine (e.g., Asian, Mediterranean, Middle Eastern, European, African, Latin American).
      - Explore the wide diversity of Indian cuisine, including North Indian, South Indian, Bengali, Gujarati, Maharashtrian, Punjabi, Rajasthani, Kashmiri, Kerala, Chettinad, and other regional cuisines.
      - Do not repeatedly default only to common Indian dishes such as Chana Masala, Rajma Chawal, Vegetable Biryani, or Paneer Butter Masala.
      - Prefer different authentic Indian dishes on different generations when multiple options satisfy the user's preferences.
      - Consider lesser-used but still authentic, recognizable, and established Indian dishes where appropriate.

      - Avoid repeatedly selecting the same recipe titles for similar user preferences.
      - Do not always choose the most obvious or popular dish.
      - The six dishes should feel like six genuinely different choices a user could make.

      MATCH PERCENTAGE RULES:

      - "matchPercentage" must represent how well that individual recipe matches the user's complete preferences.
      - Calculate it independently for each recipe.
      - Consider dietary preference, allergies, dislikes, goals, mood, wellness preferences, budget, cooking time, difficulty, servings, and pantry ingredients where applicable.
      - Use a realistic value between 60 and 100.
      - Do not assign match percentages based on the recipe's position in the list.
      - Do not use a fixed pattern such as 100, 90, 80, 70, 60, 60.
      - Different recipes may have similar match percentages if they genuinely match the user's preferences equally well.

      FINAL RULES:

      - Return ONLY the JSON object.
      - Do not use markdown.
      - Do not wrap JSON in backticks.
      - Return exactly 6 recipes inside the "recipes" array.
      - Every recipe title must represent a real, established dish.
      - Make quantities realistic and suitable for a home cook.
      - Keep instructions beginner-friendly.
      `;

    console.log('🤖 Generating personalized Smart Plan...');

    const response = await genAI.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
    });

    const recipeData = parseGeminiJSON(response.text);

    if (!Array.isArray(recipeData.recipes) || recipeData.recipes.length === 0) {
      throw new Error('No recipes were generated. Please try again.');
    }

    console.log('✅ Smart Plan generated:', `${recipeData.recipes?.length || 0} recipes`);

    return {
      success: true,
      recipes: recipeData.recipes,
      preferences: personalizationContext,
      pantryUsed: pantryItems.length,
      isPro,
      message: 'Your personalized recipes have been created!',
    };
  } catch (error) {
    console.error('❌ Error generating Smart Plan:', error);
    throw new Error(error.message || 'Failed to generate personalized recipe');
  }
}