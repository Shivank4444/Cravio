// lib/dummyRecipe.js
// Matches the server action response structure from getOrGenerateRecipe

export const DUMMY_RECIPE_RESPONSE = {
  success: true,
  recipe: {
    id: 1,
    documentId: 'recipe_1',
    title: 'Rajma Chawal',
    description:
      'A beloved North Indian comfort food consisting of tender red kidney beans cooked in a rich, spiced onion-tomato gravy, traditionally served over steaming hot basmati rice.',
    cuisine: 'indian',
    category: 'dinner',
    imageUrl: 'https://unsplash.com/photos/a-plate-of-food-93L024xGEUM',

    ingredients: [
      {
        item: 'Dry red kidney beans (Rajma)',
        amount: '1 cup',
        category: 'Protein',
      },
      {
        item: 'Basmati rice',
        amount: '1 cup',
        category: 'Grain',
      },
      {
        item: 'Onion',
        amount: '2 medium',
        category: 'Vegetable',
      },
      {
        item: 'Tomatoes',
        amount: '3 medium',
        category: 'Vegetable',
      },
      {
        item: 'Green chilies',
        amount: '2',
        category: 'Vegetable',
      },
      {
        item: 'Ginger-garlic paste',
        amount: '1 tbsp',
        category: 'Spice',
      },
      {
        item: 'Cumin seeds',
        amount: '1 tsp',
        category: 'Spice',
      },
      {
        item: 'Coriander powder',
        amount: '1 tbsp',
        category: 'Spice',
      },
      {
        item: 'Turmeric powder',
        amount: '1/2 tsp',
        category: 'Spice',
      },
      {
        item: 'Kashmiri red chili powder',
        amount: '1 tsp',
        category: 'Spice',
      },
      {
        item: 'Garam masala',
        amount: '1 tsp',
        category: 'Spice',
      },
      {
        item: 'Ghee or Vegetable oil',
        amount: '3 tbsp',
        category: 'Other',
      },
      {
        item: 'Salt',
        amount: 'to taste',
        category: 'Other',
      },
      {
        item: 'Fresh cilantro',
        amount: 'for garnish',
        category: 'Other',
      },
    ],

    instructions: [
      {
        step: 1,
        title: 'Soak the Beans',
        instruction:
          'Wash the rajma thoroughly and soak them in 3-4 cups of water for at least 8 hours or overnight.',
        tip: 'Do not skip the soaking step, as it ensures the beans cook evenly and improves digestion.',
      },
      {
        step: 2,
        title: 'Boil the Beans',
        instruction:
          'Drain the soaking water. Add the beans to a pressure cooker with 3 cups of fresh water and 1/2 tsp salt. Cook for about 15-20 minutes after the first whistle (or until the beans are completely soft and easily mashable).',
        tip: 'If cooking in a regular pot, this step will take 1-1.5 hours. Add a pinch of baking soda to speed up the process.',
      },
      {
        step: 3,
        title: 'Cook the Rice',
        instruction:
          'Wash the basmati rice until the water runs clear. Soak for 20 minutes. Boil in 2 cups of water until tender and fluffy. Fluff with a fork and set aside.',
        tip: null,
      },
      {
        step: 4,
        title: 'Prepare the Masala Base',
        instruction:
          'Heat ghee or oil in a heavy-bottomed pan. Add cumin seeds and let them splutter. Add finely chopped onions and sauté until deeply golden brown (about 10 minutes). Add ginger-garlic paste and slit green chilies, cooking for 2 more minutes.',
        tip: 'Take your time browning the onions; this builds the foundational flavor of the curry.',
      },
      {
        step: 5,
        title: 'Cook the Tomatoes and Spices',
        instruction:
          'Puree the tomatoes and add them to the pan along with turmeric, coriander powder, Kashmiri chili powder, and salt. Cook on medium heat for 10-12 minutes until the masala thickens and the oil separates at the edges.',
        tip: 'Cooking until the oil separates is crucial to remove the raw tomato taste.',
      },
      {
        step: 6,
        title: 'Simmer the Curry',
        instruction:
          'Add the boiled rajma along with its cooking water to the masala pan. Mix well. Gently mash a few beans with the back of your spoon to naturally thicken the gravy. Cover and simmer on low heat for 15 minutes.',
        tip: 'If the curry is too thick, add a little hot water to adjust the consistency.',
      },
      {
        step: 7,
        title: 'Final Touch and Serve',
        instruction:
          'Sprinkle garam masala and freshly chopped cilantro over the curry. Give it a final stir. Serve piping hot over the cooked basmati rice.',
        tip: null,
      },
    ],

    prepTime: 15,
    cookTime: 45,
    servings: 4,

    nutrition: {
      calories: '380 cal',
      protein: '14g',
      carbs: '65g',
      fat: '9g',
      fiber: '12g',
      sugar: '5g',
    },

    tips: [
      'Always use fresh, good-quality dry rajma. Old beans take much longer to cook and remain tough.',
      'For an extra rich flavor, top the served dish with a small dollop of butter or fresh cream.',
      'Rajma tastes significantly better the next day as the beans absorb the flavors of the gravy overnight.',
      'If you want a smoky profile, use a piece of heated charcoal drizzled with ghee at the very end.',
      'Serve alongside sliced raw red onions tossed with lemon juice and a pinch of salt for a traditional pairing.',
    ],

    substitutions: [
      {
        original: 'Dry red kidney beans',
        alternatives: ['Chitra Rajma', 'Jammu Rajma', 'Lobia / Black-eyed peas'],
      },
      {
        original: 'Ghee',
        alternatives: ['Mustard oil', 'Unsalted butter', 'Sunflower oil'],
      },
      {
        original: 'Basmati rice',
        alternatives: ['Sona Masoori', 'Brown Basmati', 'Foxtail Millet'],
      },
      {
        original: 'Fresh tomatoes',
        alternatives: [
          'Whisked plain yogurt / Dahi ',
          '1 tsp Amchur / Dry mango powder',
          'Store-bought tomato paste (use just 1-2 tbsp diluted in water)',
        ],
      },
    ],

    isPublic: true,
    createdAt: '2026-08-15T10:30:00Z',
    updatedAt: '2026-08-15T10:30:00Z',
  },
  recipeId: 1,
  isSaved: false,
  fromDatabase: false,
  recommendationsUsed: 3,
  recommendationsLimit: 5,
  message: 'Recipe loaded successfully!',
};
