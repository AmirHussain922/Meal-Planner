import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function InfoScreen2({ navigation }) {
  const { COLORS } = useApp();

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={styles.emoji}>📅</Text>
      <Text style={[styles.title, { color: COLORS.text }]}>Plan Your Meals</Text>
      <Text style={[styles.desc, { color: COLORS.textLight }]}>
        Schedule your breakfast, lunch, and dinner for the next 2 weeks. Stay organized and eat healthy.
      </Text>

      <View style={styles.dots}>
        <View style={[styles.dot, { backgroundColor: COLORS.border }]} />
        <View style={[styles.dot, { backgroundColor: COLORS.primary, width: 25 }]} />
        <View style={[styles.dot, { backgroundColor: COLORS.border }]} />
      </View>

      <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.primary }]} onPress={() => navigation.navigate('Info3')}>
        <Text style={styles.btnText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  emoji: { fontSize: 80, marginBottom: 20 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 15 },
  desc: { fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: 40 },
  dots: { flexDirection: 'row', gap: 8, marginBottom: 30 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  btn: { paddingVertical: 16, paddingHorizontal: 60, borderRadius: 30 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});