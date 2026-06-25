import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function AddShoppingItemScreen({ navigation }) {
  const { addShoppingItem, COLORS } = useApp();
  const [name, setName] = useState('');

  const handleAdd = () => {
    if (name.trim()) {
      addShoppingItem({ name: name.trim() });
      navigation.goBack();
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={[styles.label, { color: COLORS.text }]}>Item Name</Text>
      <TextInput
        style={[styles.input, { backgroundColor: COLORS.inputBg, color: COLORS.text, borderColor: COLORS.border }]}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Olive Oil, 1kg Rice..."
        placeholderTextColor={COLORS.placeholder}
      />
      <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.primary }]} onPress={handleAdd}>
        <Text style={styles.btnText}>➕ Add to List</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 10 },
  input: { borderRadius: 10, padding: 14, borderWidth: 1, fontSize: 16 },
  btn: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 25 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});