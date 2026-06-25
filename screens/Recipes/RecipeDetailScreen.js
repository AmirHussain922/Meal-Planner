import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, Image, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator
} from 'react-native';
import { useApp } from '../../context/AppContext';
import { fetchNutrition } from '../../services/nutrition';

// ─── Nutrition Card ───────────────────────────────────────────────
function NutritionCard({ nutrition, loading, error, COLORS }) {
  if (loading) {
    return (
      <View style={[cardStyles.card, { backgroundColor: COLORS.card }]}>
        <Text style={[cardStyles.heading, { color: COLORS.text }]}>🔥 Nutrition Info</Text>
        <ActivityIndicator color={COLORS.primary} style={{ marginTop: 12 }} />
        <Text style={[cardStyles.sub, { color: COLORS.textLight }]}>Calculating calories…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[cardStyles.card, { backgroundColor: COLORS.card }]}>
        <Text style={[cardStyles.heading, { color: COLORS.text }]}>🔥 Nutrition Info</Text>
        <View style={{ padding: 10, backgroundColor: '#ffebee', borderRadius: 8, marginTop: 8 }}>
          <Text style={{ color: '#c62828', fontSize: 13 }}>⚠️ {error}</Text>
        </View>
      </View>
    );
  }

  if (!nutrition) {
    return (
      <View style={[cardStyles.card, { backgroundColor: COLORS.card }]}>
        <Text style={[cardStyles.heading, { color: COLORS.text }]}>🔥 Nutrition Info</Text>
        <Text style={[cardStyles.sub, { color: COLORS.textLight }]}>
          Nutrition data unavailable. Add your CalorieNinjas API key to enable this.
        </Text>
      </View>
    );
  }

  const { calories, protein, fat, carbs, fiber } = nutrition;
  const macroTotal = protein + fat + carbs || 1;

  const macros = [
    { label: 'Protein', value: protein, unit: 'g', color: '#4CAF50', pct: protein / macroTotal },
    { label: 'Carbs',   value: carbs,   unit: 'g', color: '#2196F3', pct: carbs   / macroTotal },
    { label: 'Fat',     value: fat,     unit: 'g', color: '#FF9800', pct: fat     / macroTotal },
  ];

  return (
    <View style={[cardStyles.card, { backgroundColor: COLORS.card }]}>
      <Text style={[cardStyles.heading, { color: COLORS.text }]}>🔥 Nutrition Info</Text>
      <Text style={[cardStyles.sub, { color: COLORS.textLight }]}>Estimated per recipe</Text>

      {/* Calorie total */}
      <View style={cardStyles.calRow}>
        <Text style={[cardStyles.calNum, { color: COLORS.primary }]}>{Math.round(calories)}</Text>
        <Text style={[cardStyles.calLabel, { color: COLORS.textLight }]}>kcal total</Text>
      </View>

      {/* Macro bars */}
      {macros.map(m => (
        <View key={m.label} style={cardStyles.macroRow}>
          <Text style={[cardStyles.macroLabel, { color: COLORS.text }]}>{m.label}</Text>
          <View style={[cardStyles.barBg, { backgroundColor: COLORS.background }]}>
            <View style={[cardStyles.barFill, { width: `${Math.min(m.pct * 100, 100)}%`, backgroundColor: m.color }]} />
          </View>
          <Text style={[cardStyles.macroVal, { color: COLORS.text }]}>{m.value}{m.unit}</Text>
        </View>
      ))}

      {fiber > 0 && (
        <Text style={[cardStyles.fiber, { color: COLORS.textLight }]}>🌿 Fiber: {fiber}g</Text>
      )}
    </View>
  );
}

const cardStyles = StyleSheet.create({
  card:       { borderRadius: 16, padding: 18, marginTop: 20 },
  heading:    { fontSize: 17, fontWeight: '700', marginBottom: 2 },
  sub:        { fontSize: 12, marginBottom: 12 },
  calRow:     { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginBottom: 16 },
  calNum:     { fontSize: 42, fontWeight: '800' },
  calLabel:   { fontSize: 14 },
  macroRow:   { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 8 },
  macroLabel: { width: 60, fontSize: 13, fontWeight: '600' },
  barBg:      { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
  barFill:    { height: '100%', borderRadius: 4 },
  macroVal:   { width: 46, fontSize: 12, textAlign: 'right' },
  fiber:      { fontSize: 12, marginTop: 6 },
});
// ─────────────────────────────────────────────────────────────────

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipe } = route.params;
  const { savedRecipes, deleteRecipe, saveApiRecipe, addMeal, COLORS } = useApp();

  const [nutrition, setNutrition]         = useState(recipe.nutrition || null);
  const [nutritionLoading, setNutritionLoading] = useState(false);
  const [nutritionError, setNutritionError]     = useState(null);

  const isSaved = savedRecipes.find(r => r.id === recipe.id);
  const isCustom = recipe.isCustom;
  const ingredients = recipe.extendedIngredients || recipe.ingredients || [];

  // ── Fetch nutrition on mount if not already cached ──
  useEffect(() => {
    if (!nutrition && ingredients.length > 0) {
      setNutritionLoading(true);
      setNutritionError(null);
      fetchNutrition(ingredients)
        .then(data => {
          if (data?.error) {
            setNutritionError(data.message || 'Nutrition lookup failed');
            setNutrition(null);
          } else {
            setNutrition(data);
            setNutritionError(null);
          }
        })
        .catch(err => {
          setNutritionError(err.message || 'Network error');
          setNutrition(null);
        })
        .finally(() => setNutritionLoading(false));
    }
  }, []);

  const handleDelete = () => {
    Alert.alert('Delete Recipe', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: () => { deleteRecipe(recipe.id); navigation.goBack(); }
      }
    ]);
  };

  // ── Save with nutrition attached ──
  const handleSave = () => {
    saveApiRecipe({ ...recipe, nutrition });
  };

  // ── Add to today's meal plan with nutrition ──
  const handleAddToMealPlan = () => {
    const today = new Date().toISOString().split('T')[0];
    addMeal(today, {
      id:          recipe.id,
      title:       recipe.title,
      image:       recipe.image,
      ingredients: ingredients,
      nutrition,
    });
    Alert.alert('Added!', `${recipe.title} added to today's meal plan.`);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Image
        source={{ uri: recipe.image || 'https://via.placeholder.com/400' }}
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={[styles.title, { color: COLORS.text }]}>{recipe.title}</Text>

        <View style={styles.row}>
          <Text style={[styles.badge, { backgroundColor: COLORS.secondary }]}>🏷 {recipe.category || 'Recipe'}</Text>
          <Text style={[styles.badge, { backgroundColor: COLORS.secondary }]}>🌍 {recipe.area || 'Worldwide'}</Text>
        </View>

        {/* ── Nutrition Card ── */}
        <NutritionCard
          nutrition={nutrition}
          loading={nutritionLoading}
          error={nutritionError}
          COLORS={COLORS}
        />

        <Text style={[styles.section, { color: COLORS.text }]}>Ingredients</Text>
        {ingredients.length > 0 ? (
          ingredients.map((ing, i) => (
            <Text key={i} style={[styles.item, { color: COLORS.text }]}>• {ing.original || ing}</Text>
          ))
        ) : (
          <Text style={[styles.empty, { color: COLORS.textLight }]}>No ingredients listed.</Text>
        )}

        <Text style={[styles.section, { color: COLORS.text }]}>Instructions</Text>
        <Text style={[styles.text, { color: COLORS.text }]}>{recipe.instructions || 'No instructions provided.'}</Text>

        <View style={styles.actions}>
          {/* Add to Meal Plan */}
          <TouchableOpacity
            style={[styles.btnPrimary, { backgroundColor: COLORS.primary }]}
            onPress={handleAddToMealPlan}
          >
            <Text style={styles.btnText}>📅 Add to Today's Meal Plan</Text>
          </TouchableOpacity>

          {!isSaved && !isCustom && (
            <TouchableOpacity
              style={[styles.btnSecondary, { backgroundColor: COLORS.card, borderColor: COLORS.primary }]}
              onPress={handleSave}
            >
              <Text style={[styles.btnTextSecondary, { color: COLORS.primary }]}>⭐ Save to My Recipes</Text>
            </TouchableOpacity>
          )}

          {isCustom && (
            <>
              <TouchableOpacity
                style={[styles.btnSecondary, { backgroundColor: COLORS.card, borderColor: COLORS.primary }]}
                onPress={() => navigation.navigate('EditRecipe', { recipe })}
              >
                <Text style={[styles.btnTextSecondary, { color: COLORS.primary }]}>✏️ Edit Recipe</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btnDanger, { backgroundColor: COLORS.danger }]}
                onPress={handleDelete}
              >
                <Text style={styles.btnText}>🗑 Delete Recipe</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1 },
  image:            { width: '100%', height: 250 },
  content:          { padding: 20 },
  title:            { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  row:              { flexDirection: 'row', gap: 10, marginBottom: 4 },
  badge:            { color: '#fff', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, fontSize: 13, fontWeight: '600', overflow: 'hidden' },
  section:          { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  item:             { fontSize: 15, marginVertical: 3, lineHeight: 22 },
  text:             { fontSize: 15, lineHeight: 24 },
  empty:            { fontSize: 14, fontStyle: 'italic' },
  actions:          { marginTop: 30, gap: 12 },
  btnPrimary:       { padding: 16, borderRadius: 12, alignItems: 'center' },
  btnSecondary:     { padding: 16, borderRadius: 12, alignItems: 'center', borderWidth: 1 },
  btnDanger:        { padding: 16, borderRadius: 12, alignItems: 'center' },
  btnText:          { color: '#fff', fontSize: 16, fontWeight: '600' },
  btnTextSecondary: { fontSize: 16, fontWeight: '600' },
});