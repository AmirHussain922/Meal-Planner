
const MEALDB_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

function buildUrl(endpoint, params = {}) {
  const query = new URLSearchParams(params).toString();
  return `${MEALDB_BASE_URL}${endpoint}${query ? `?${query}` : ''}`;
}

// ==============================
// SAFE FETCH
// ==============================
async function safeFetch(url) {
  console.log('[MealDB] GET:', url);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  console.log('[MealDB] Response:', JSON.stringify(data).slice(0, 200));
  return data;
}

// ==============================
// EXTRACT INGREDIENTS
// ==============================
function extractIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();
    if (name && name !== '') {
      ingredients.push({
        id: i,
        name,
        measure: measure || '',
        original: measure ? `${measure} ${name}` : name,
        image: `https://www.themealdb.com/images/ingredients/${encodeURIComponent(name)}-Small.png`,
      });
    }
  }
  return ingredients;
}

// ==============================
// EXTRACT STEPS
// ==============================
function extractSteps(instructions = '') {
  return instructions
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, index) => ({
      number: index + 1,
      step: line.replace(/^\d+[\.\)]\s*/, ''),
    }));
}

// ==============================
// NORMALIZE MEAL
// ==============================
function normalizeMeal(meal) {
  if (!meal) return null;
  return {
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory,
    area: meal.strArea,
    tags: meal.strTags ? meal.strTags.split(',').map((t) => t.trim()) : [],
    youtubeUrl: meal.strYoutube || null,
    sourceUrl: meal.strSource || null,
    instructions: meal.strInstructions || '',
    steps: extractSteps(meal.strInstructions),
    ingredients: extractIngredients(meal),
    _raw: meal,
  };
}

// ==============================
// SEARCH RECIPES
// ==============================
export const searchRecipes = async (query) => {
  try {
    if (!query || query.trim() === '') return [];

    const url = buildUrl('/search.php', { s: query.trim() });
    const data = await safeFetch(url);

    if (!data?.meals) {
      console.warn('[MealDB] No results for:', query);
      return [];
    }

    return data.meals.map(normalizeMeal).filter(Boolean);
  } catch (error) {
    console.error('[MealDB] searchRecipes Error:', error.message);
    throw error;
  }
};

// ==============================
// GET RECIPE DETAILS
// ==============================
export const getRecipeDetails = async (id) => {
  try {
    if (!id) throw new Error('id is required');

    const url = buildUrl('/lookup.php', { i: id });
    const data = await safeFetch(url);

    if (!data?.meals?.length) {
      throw new Error(`No meal found for id: ${id}`);
    }

    return normalizeMeal(data.meals[0]);
  } catch (error) {
    console.error('[MealDB] getRecipeDetails Error:', error.message);
    throw error;
  }
};

// ==============================
// GET CATEGORIES
// ==============================
export const getCategories = async () => {
  try {
    const data = await safeFetch(buildUrl('/categories.php'));
    return data?.categories || [];
  } catch (error) {
    console.error('[MealDB] getCategories Error:', error.message);
    throw error;
  }
};

// ==============================
// SEARCH BY CATEGORY
// ==============================
export const searchByCategory = async (category) => {
  try {
    const data = await safeFetch(buildUrl('/filter.php', { c: category }));
    return data?.meals || [];
  } catch (error) {
    console.error('[MealDB] searchByCategory Error:', error.message);
    throw error;
  }
};