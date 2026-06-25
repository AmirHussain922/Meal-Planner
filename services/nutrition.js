import { SPOONACULAR_API_KEY } from '../constants/config';

const BASE_URL = 'https://api.spoonacular.com';

// ==============================
// FETCH NUTRITION VIA SPOONACULAR
// Uses /recipes/parseIngredients (1 point per ingredient)
// Free tier: 150 points/day
// ==============================
export const fetchNutrition = async (ingredients = []) => {
  try {
    if (!SPOONACULAR_API_KEY || SPOONACULAR_API_KEY.length < 10) {
      console.error('[Spoonacular] API key missing or invalid');
      return { error: true, message: 'Spoonacular API key missing in constants/config.js' };
    }

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return { error: true, message: 'No ingredients provided' };
    }

    // Build newline-separated list: "250g Butter\n200g Pistachio\n80g Plain Flour..."
    const ingredientList = ingredients
      .map(ing => {
        if (typeof ing === 'string') return ing;
        // Support TheMealDB format: { original: "250g Butter", name: "Butter", measure: "250g" }
        return ing?.original || `${ing?.measure || ''} ${ing?.name || ''}`.trim();
      })
      .filter(Boolean)
      .join('\n');

    if (!ingredientList.trim()) {
      return { error: true, message: 'Could not build ingredient list' };
    }

    console.log('[Spoonacular] Parsing', ingredients.length, 'ingredients...');

    const params = new URLSearchParams({
      apiKey: SPOONACULAR_API_KEY,
      servings: 1,
      includeNutrition: true,
      language: 'en',
    });

    const response = await fetch(`${BASE_URL}/recipes/parseIngredients?${params.toString()}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `ingredientList=${encodeURIComponent(ingredientList)}`,
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`[Spoonacular] HTTP ${response.status}:`, text);
      return { error: true, message: `Spoonacular ${response.status}: ${text}` };
    }

    const parsed = await response.json();

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return { error: true, message: 'Spoonacular could not parse ingredients' };
    }

    // ── Aggregate nutrition across all parsed ingredients ──
    const raw = parsed.reduce(
      (acc, item) => {
        const nutrients = item.nutrition?.nutrients || [];
        const get = (name) => nutrients.find(n => n.name === name)?.amount || 0;

        return {
          calories: acc.calories + get('Calories'),
          protein:  acc.protein  + get('Protein'),
          fat:      acc.fat      + get('Fat'),
          carbs:    acc.carbs    + get('Carbohydrates'),
          fiber:    acc.fiber    + get('Fiber'),
          sugar:    acc.sugar    + get('Sugar'),
          sodium:   acc.sodium   + get('Sodium'),
        };
      },
      { calories: 0, protein: 0, fat: 0, carbs: 0, fiber: 0, sugar: 0, sodium: 0 }
    );

    // Round to 1 decimal
    const totals = Object.fromEntries(
      Object.entries(raw).map(([k, v]) => [k, Math.round(v * 10) / 10])
    );

    console.log('[Spoonacular] Totals:', totals);

    return { ...totals, items: parsed };
  } catch (error) {
    console.error('[Spoonacular] Error:', error.message);
    return { error: true, message: error.message };
  }
};