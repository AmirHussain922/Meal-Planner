import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function MealPlanScreen({ navigation }) {
  const { mealPlans, COLORS } = useApp();

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const renderDay = ({ item }) => {
    const meals = mealPlans[item] || [];
    return (
      <TouchableOpacity
        style={[styles.dayCard, { backgroundColor: COLORS.card }]}
        onPress={() => navigation.navigate('DayDetail', { date: item })}
      >
        <View>
          <Text style={[styles.date, { color: COLORS.text }]}>{new Date(item).toDateString()}</Text>
          <Text style={[styles.count, { color: COLORS.textLight }]}>{meals.length} meal{meals.length !== 1 ? 's' : ''}</Text>
        </View>
        <Text style={[styles.arrow, { color: COLORS.primary }]}>›</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={[styles.header, { color: COLORS.text }]}>📅 Next 2 Weeks</Text>
      <FlatList data={days} keyExtractor={item => item} renderItem={renderDay} contentContainerStyle={{ padding: 15 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { fontSize: 20, fontWeight: 'bold', padding: 15, paddingBottom: 5 },
  dayCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 12, marginBottom: 10, elevation: 1 },
  date: { fontSize: 16, fontWeight: '600' },
  count: { fontSize: 13, marginTop: 4 },
  arrow: { fontSize: 22, fontWeight: 'bold' },
});