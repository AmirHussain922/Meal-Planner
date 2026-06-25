import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function GetStartedScreen({ navigation }) {
  const { COLORS } = useApp();

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      <Text style={styles.emoji}>👨‍🍳</Text>
      <Text style={[styles.title, { color: COLORS.text }]}>Welcome to Meal Planner</Text>
      <Text style={[styles.desc, { color: COLORS.textLight }]}>
        Discover recipes, plan your meals, and generate shopping lists — all in one place.
      </Text>

      <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.primary }]} onPress={() => navigation.navigate('Info1')}>
        <Text style={styles.btnText}>Get Started →</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.skip} onPress={() => navigation.navigate('Auth', { screen: 'Login' })}>
        <Text style={[styles.skipText, { color: COLORS.primary }]}>Skip to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 },
  emoji: { fontSize: 80, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  desc: { fontSize: 16, textAlign: 'center', lineHeight: 24, marginBottom: 40 },
  btn: { paddingVertical: 18, paddingHorizontal: 50, borderRadius: 30 },
  btnText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  skip: { marginTop: 20 },
  skipText: { fontSize: 15, fontWeight: '600' },
});