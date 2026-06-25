import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const { savedRecipes, mealPlans, shoppingList, COLORS } = useApp();
  const totalMeals = Object.values(mealPlans).reduce((s, d) => s + d.length, 0);

  const Stat = ({ icon, label, value }) => (
    <View style={[styles.stat, { backgroundColor: COLORS.card }]}>
      <Ionicons name={icon} size={28} color={COLORS.primary} />
      <Text style={[styles.val, { color: COLORS.text }]}>{value}</Text>
      <Text style={[styles.lab, { color: COLORS.textLight }]}>{label}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={[styles.header, { color: COLORS.text }]}>📊 Your Kitchen Stats</Text>
      <View style={styles.grid}>
        <Stat icon="restaurant-outline" label="Recipes" value={savedRecipes.length} />
        <Stat icon="calendar-outline" label="Planned" value={totalMeals} />
        <Stat icon="cart-outline" label="To Buy" value={shoppingList.filter(i => !i.checked).length} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 25 },
  grid: { flexDirection: 'row', justifyContent: 'space-between' },
  stat: { borderRadius: 16, padding: 20, alignItems: 'center', width: '30%', elevation: 2 },
  val: { fontSize: 22, fontWeight: 'bold', marginVertical: 8 },
  lab: { fontSize: 12 },
});