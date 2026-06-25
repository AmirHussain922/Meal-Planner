import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

export default function DayDetailScreen({ route, navigation }) {
  const { date } = route.params;
  const { mealPlans, removeMeal, COLORS } = useApp();
  const meals = mealPlans[date] || [];

  const handleRemove = (mealId) => {
    Alert.alert('Remove Meal', 'Remove this from your plan?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', onPress: () => removeMeal(date, mealId) }
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={[styles.header, { color: COLORS.text }]}>{new Date(date).toDateString()}</Text>
      <FlatList
        data={meals}
        keyExtractor={item => item.mealId}
        renderItem={({ item }) => (
          <View style={[styles.mealCard, { backgroundColor: COLORS.card }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.mealTitle, { color: COLORS.text }]}>{item.title}</Text>
              <Text style={[styles.mealType, { color: COLORS.textLight }]}>{item.type}</Text>
            </View>
            <TouchableOpacity onPress={() => handleRemove(item.mealId)}>
              <Ionicons name="trash-outline" size={22} color={COLORS.danger} />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={[styles.empty, { color: COLORS.textLight }]}>No meals planned. Tap + to add one.</Text>}
        contentContainerStyle={{ padding: 15 }}
      />
      <TouchableOpacity style={[styles.fab, { backgroundColor: COLORS.primary }]} onPress={() => navigation.navigate('AddMeal', { date })}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { fontSize: 22, fontWeight: 'bold', padding: 15, paddingBottom: 5 },
  mealCard: { flexDirection: 'row', alignItems: 'center', padding: 15, borderRadius: 12, marginBottom: 10, elevation: 1 },
  mealTitle: { fontSize: 16, fontWeight: '600' },
  mealType: { fontSize: 13, marginTop: 4, textTransform: 'capitalize' },
  empty: { textAlign: 'center', marginTop: 40 },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 5 },
});