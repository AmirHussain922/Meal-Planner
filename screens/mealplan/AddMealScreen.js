import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';

const TYPES = ['breakfast', 'lunch', 'dinner', 'snack'];

export default function AddMealScreen({ route, navigation }) {
  const { date } = route.params;
  const { savedRecipes, addMeal, COLORS } = useApp();
  const [type, setType] = useState('lunch');

  const handleSelect = (recipe) => {
    addMeal(date, {
      title: recipe.title,
      recipeId: recipe.id,
      type,
      ingredients: recipe.ingredients || [],
    });
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={[styles.label, { color: COLORS.text }]}>Meal Type</Text>
      <View style={styles.typeRow}>
        {TYPES.map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.typeBtn, type === t && { backgroundColor: COLORS.primary, borderColor: COLORS.primary }, { backgroundColor: COLORS.card, borderColor: COLORS.border }]}
            onPress={() => setType(t)}
          >
            <Text style={[styles.typeText, type === t && { color: '#fff', fontWeight: '600' }, { color: COLORS.text }]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.label, { color: COLORS.text }]}>Select a Saved Recipe</Text>
      <FlatList
        data={savedRecipes}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, { backgroundColor: COLORS.card }]} onPress={() => handleSelect(item)}>
            <Text style={[styles.title, { color: COLORS.text }]}>{item.title}</Text>
            <Text style={[styles.meta, { color: COLORS.textLight }]}>{item.readyInMinutes} min • {item.servings} servings</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={[styles.empty, { color: COLORS.textLight }]}>Save recipes first to add them to your plan.</Text>}
        contentContainerStyle={{ padding: 15 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  label: { fontSize: 16, fontWeight: '600', margin: 15, marginBottom: 10 },
  typeRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 15, marginBottom: 10 },
  typeBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  typeText: { fontSize: 14, textTransform: 'capitalize' },
  card: { padding: 16, borderRadius: 12, marginBottom: 10, marginHorizontal: 15 },
  title: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 13, marginTop: 4 },
  empty: { textAlign: 'center', marginTop: 40 },
});