import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';

export default function ShoppingListScreen({ navigation }) {
  const { shoppingList, toggleItem, deleteShoppingItem, COLORS } = useApp();

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <FlatList
        data={shoppingList}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={[styles.item, { backgroundColor: COLORS.card }]}>
            <TouchableOpacity onPress={() => toggleItem(item.id)} style={styles.checkbox}>
              <Ionicons
                name={item.checked ? 'checkbox' : 'square-outline'}
                size={24}
                color={item.checked ? COLORS.success : COLORS.textLight}
              />
            </TouchableOpacity>
            <Text style={[styles.text, item.checked && { textDecorationLine: 'line-through', color: COLORS.textLight }, { color: COLORS.text }]}>{item.name}</Text>
            <TouchableOpacity onPress={() => deleteShoppingItem(item.id)}>
              <Ionicons name="trash-outline" size={20} color={COLORS.danger} />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={[styles.empty, { color: COLORS.textLight }]}>Your shopping list is empty.</Text>}
        contentContainerStyle={{ padding: 15 }}
      />
      <TouchableOpacity style={[styles.fab, { backgroundColor: COLORS.primary }]} onPress={() => navigation.navigate('AddItem')}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  item: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, marginBottom: 8, marginHorizontal: 15 },
  checkbox: { marginRight: 12 },
  text: { flex: 1, fontSize: 16 },
  empty: { textAlign: 'center', marginTop: 40 },
  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', elevation: 5 },
});