import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function SplashScreen({ navigation }) {
  const { COLORS } = useApp();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.5);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('GetStarted');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: COLORS.primary }]}>
      <Animated.View style={[styles.logoBox, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <Text style={styles.logoEmoji}>🍳</Text>
        <Text style={styles.logoText}>Meal Planner</Text>
        <Text style={styles.tagline}>Plan. Cook. Enjoy.</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  logoBox: { alignItems: 'center' },
  logoEmoji: { fontSize: 80, marginBottom: 10 },
  logoText: { fontSize: 36, fontWeight: 'bold', color: '#fff' },
  tagline: { fontSize: 16, color: '#fff', marginTop: 8, opacity: 0.9 },
});