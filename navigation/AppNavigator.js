import React, { useState, useCallback } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomDrawer from './CustomDrawer';
import MainTabNavigator from './MainTabNavigator';
import ProfileScreen from '../screens/profile/ProfileScreen';
import SettingsScreen from '../screens/profile/SettingsScreen';
import { useApp } from '../context/AppContext';

const Stack = createStackNavigator();

function DrawerWrapper({ navigation }) {
  const { COLORS } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavigate = useCallback((screen) => {
    setDrawerOpen(false);
    setTimeout(() => {
      if (screen === 'Home') {
        navigation.navigate('Home', { screen: 'Recipes' });
      } else {
        navigation.navigate(screen);
      }
    }, 300);
  }, [navigation]);

  return (
    <CustomDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} onNavigate={handleNavigate}>
      <View style={[styles.header, { backgroundColor: COLORS.card, borderBottomColor: COLORS.border }]}>
        <TouchableOpacity onPress={() => setDrawerOpen(true)}>
          <Ionicons name="menu" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: COLORS.text }]}>🍳 Meal Planner</Text>
        <View style={{ width: 28 }} />
      </View>
      <View style={{ flex: 1 }}>
        <MainTabNavigator />
      </View>
    </CustomDrawer>
  );
}

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={DrawerWrapper} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: true, title: '📊 My Stats' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: true, title: '⚙️ Settings' }} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 50,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
});