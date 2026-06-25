import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { searchRecipes as apiSearch, getRecipeDetails as apiDetails } from '../services/api';
import { LIGHT_COLORS, DARK_COLORS } from '../constants/colors';

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [savedRecipes, setSavedRecipes]         = useState([]);
  const [mealPlans, setMealPlans]               = useState({});
  const [shoppingList, setShoppingList]         = useState([]);
  const [loading, setLoading]                   = useState(false);
  const [isDarkMode, setIsDarkMode]             = useState(false);
  const [dailyCalorieGoal, setDailyCalorieGoal] = useState(2000); // ← NEWhjh

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [r, m, s, d, g] = await Promise.all([
        AsyncStorage.getItem('savedRecipes'),
        AsyncStorage.getItem('mealPlans'),
        AsyncStorage.getItem('shoppingList'),
        AsyncStorage.getItem('darkMode'),
        AsyncStorage.getItem('dailyCalorieGoal'), // ← NEW
      ]);
      if (r) setSavedRecipes(JSON.parse(r));
      if (m) setMealPlans(JSON.parse(m));
      if (s) setShoppingList(JSON.parse(s));
      if (d) setIsDarkMode(JSON.parse(d));
      if (g) setDailyCalorieGoal(JSON.parse(g)); // ← NEW
    } catch (e) { console.error(e); }
  };

  const persist = async (key, val) => {
    await AsyncStorage.setItem(key, JSON.stringify(val));
  };

  const toggleDarkMode = async () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    await persist('darkMode', next);
  };

  const COLORS = isDarkMode ? DARK_COLORS : LIGHT_COLORS;

  // ─── NEW: Update daily calorie goal ───
  const updateDailyCalorieGoal = async (goal) => {
    const val = Number(goal);
    setDailyCalorieGoal(val);
    await persist('dailyCalorieGoal', val);
  };

  // ─── NEW: Get total nutrition for a specific date ───
  // Sums nutrition stored on each meal in the meal plan
  const getDayNutrition = (date) => {
    const meals = mealPlans[date] || [];
    return meals.reduce(
      (acc, meal) => {
        const n = meal.nutrition;
        if (!n) return acc;
        return {
          calories: Math.round(acc.calories + (n.calories || 0)),
          protein:  Math.round((acc.protein  + (n.protein  || 0)) * 10) / 10,
          fat:      Math.round((acc.fat      + (n.fat      || 0)) * 10) / 10,
          carbs:    Math.round((acc.carbs    + (n.carbs    || 0)) * 10) / 10,
        };
      },
      { calories: 0, protein: 0, fat: 0, carbs: 0 }
    );
  };

  // ─── Recipe CRUD ───
  const addRecipe = async (recipe) => {
    const next = [...savedRecipes, { ...recipe, id: Date.now().toString(), isCustom: true }];
    setSavedRecipes(next);
    await persist('savedRecipes', next);
  };

  const updateRecipe = async (id, updates) => {
    const next = savedRecipes.map(r => r.id === id ? { ...r, ...updates } : r);
    setSavedRecipes(next);
    await persist('savedRecipes', next);
  };

  const deleteRecipe = async (id) => {
    const next = savedRecipes.filter(r => r.id !== id);
    setSavedRecipes(next);
    await persist('savedRecipes', next);
  };

  // ← UPDATED: also stores nutrition if present
  const saveApiRecipe = async (recipe) => {
    if (!savedRecipes.find(r => r.id === recipe.id)) {
      const next = [...savedRecipes, { ...recipe, isApi: true }];
      setSavedRecipes(next);
      await persist('savedRecipes', next);
    }
  };

  // ─── Meal Plan CRUD ───
  // ← UPDATED: meal can now include a `nutrition` field
  const addMeal = async (date, meal) => {
    const day = mealPlans[date] || [];
    const next = {
      ...mealPlans,
      [date]: [...day, { ...meal, mealId: Date.now().toString() }],
    };
    setMealPlans(next);
    await persist('mealPlans', next);
    generateShopping(next);
  };

  const removeMeal = async (date, mealId) => {
    const day = (mealPlans[date] || []).filter(m => m.mealId !== mealId);
    const next = { ...mealPlans, [date]: day };
    if (day.length === 0) delete next[date];
    setMealPlans(next);
    await persist('mealPlans', next);
    generateShopping(next);
  };

  // ─── Shopping CRUD ───
  const addShoppingItem = async (item) => {
    const next = [...shoppingList, { ...item, id: Date.now().toString(), checked: false }];
    setShoppingList(next);
    await persist('shoppingList', next);
  };

  const toggleItem = async (id) => {
    const next = shoppingList.map(i => i.id === id ? { ...i, checked: !i.checked } : i);
    setShoppingList(next);
    await persist('shoppingList', next);
  };

  const deleteShoppingItem = async (id) => {
    const next = shoppingList.filter(i => i.id !== id);
    setShoppingList(next);
    await persist('shoppingList', next);
  };

  const generateShopping = (plans) => {
    const auto = [];
    Object.values(plans).forEach(day =>
      day.forEach(meal => {
        (meal.ingredients || []).forEach(ing => {
          const name = typeof ing === 'string' ? ing : (ing.original || ing.name || 'Unknown');
          auto.push({ name, id: Date.now().toString() + Math.random(), checked: false, auto: true });
        });
      })
    );
    setShoppingList(prev => {
      const manual = prev.filter(i => !i.auto);
      return [...manual, ...auto];
    });
    AsyncStorage.setItem('shoppingList', JSON.stringify([...shoppingList.filter(i => !i.auto), ...auto]));
  };

  // ─── API ───
  const searchRecipes = async (query) => {
    setLoading(true);
    try { return await apiSearch(query); }
    finally { setLoading(false); }
  };

  const getRecipeDetails = async (id) => {
    setLoading(true);
    try { return await apiDetails(id); }
    finally { setLoading(false); }
  };

  return (
    <AppContext.Provider value={{
      savedRecipes, mealPlans, shoppingList, loading,
      isDarkMode, toggleDarkMode, COLORS,
      addRecipe, updateRecipe, deleteRecipe, saveApiRecipe,
      addMeal, removeMeal,
      addShoppingItem, toggleItem, deleteShoppingItem,
      searchRecipes, getRecipeDetails,
      // ── NEW nutrition exports ──
      dailyCalorieGoal, updateDailyCalorieGoal, getDayNutrition,
    }}>
      {children}
    </AppContext.Provider>
  );
};