import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, Alert
} from 'react-native';
import { useApp } from '../../context/AppContext';

export default function AddRecipeScreen({ navigation }) {
  const { addRecipe, COLORS } = useApp();
  const [title, setTitle] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [time, setTime] = useState('');
  const [servings, setServings] = useState('');

  const handleSave = () => {
    if (!title.trim()) { Alert.alert('Error', 'Title is required'); return; }
    addRecipe({
      title,
      ingredients: ingredients.split('\n').filter(i => i.trim()),
      instructions,
      readyInMinutes: Number(time) || 0,
      servings: Number(servings) || 1,
      image: 'https://via.placeholder.com/400',
    });
    navigation.goBack();
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={[styles.label, { color: COLORS.text }]}>Recipe Name *</Text>
      <TextInput 
        style={[styles.input, { backgroundColor: COLORS.inputBg, color: COLORS.text, borderColor: COLORS.border }]} 
        value={title} 
        onChangeText={setTitle} 
        placeholder="e.g. Grandma's Lasagna"
        placeholderTextColor={COLORS.placeholder}
      />

      <Text style={[styles.label, { color: COLORS.text }]}>Ingredients (one per line)</Text>
      <TextInput 
        style={[styles.input, { height: 100, backgroundColor: COLORS.inputBg, color: COLORS.text, borderColor: COLORS.border }]} 
        multiline 
        value={ingredients} 
        onChangeText={setIngredients} 
        placeholder="Pasta&#10;Tomato Sauce&#10;Cheese"
        placeholderTextColor={COLORS.placeholder}
      />

      <Text style={[styles.label, { color: COLORS.text }]}>Instructions</Text>
      <TextInput 
        style={[styles.input, { height: 120, backgroundColor: COLORS.inputBg, color: COLORS.text, borderColor: COLORS.border }]} 
        multiline 
        value={instructions} 
        onChangeText={setInstructions} 
        placeholder="Step by step..."
        placeholderTextColor={COLORS.placeholder}
      />

      <View style={styles.row}>
        <View style={styles.half}>
          <Text style={[styles.label, { color: COLORS.text }]}>Time (min)</Text>
          <TextInput 
            style={[styles.input, { backgroundColor: COLORS.inputBg, color: COLORS.text, borderColor: COLORS.border }]} 
            keyboardType="numeric" 
            value={time} 
            onChangeText={setTime}
            placeholderTextColor={COLORS.placeholder}
          />
        </View>
        <View style={styles.half}>
          <Text style={[styles.label, { color: COLORS.text }]}>Servings</Text>
          <TextInput 
            style={[styles.input, { backgroundColor: COLORS.inputBg, color: COLORS.text, borderColor: COLORS.border }]} 
            keyboardType="numeric" 
            value={servings} 
            onChangeText={setServings}
            placeholderTextColor={COLORS.placeholder}
          />
        </View>
      </View>

      <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.primary }]} onPress={handleSave}>
        <Text style={styles.btnText}>💾 Save Recipe</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 6, marginTop: 15 },
  input: { borderRadius: 10, padding: 12, borderWidth: 1, fontSize: 15 },
  row: { flexDirection: 'row', gap: 15 },
  half: { flex: 1 },
  btn: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 30 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});