import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import RecipeStack from './RecipeStack';
import MealPlanStack from './MealPlanStack';
import ShoppingStack from './ShoppingStack';
import { LIGHT_COLORS } from '../constants/colors';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let icon;
          if (route.name === 'Recipes') icon = 'restaurant';
          else if (route.name === 'MealPlan') icon = 'calendar';
          else icon = 'cart';
          return <Ionicons name={icon} size={size} color={color} />;
        },
        tabBarActiveTintColor: LIGHT_COLORS.primary,
        tabBarInactiveTintColor: LIGHT_COLORS.textLight,
        headerShown: false,
        tabBarStyle: { backgroundColor: '#fff', borderTopColor: LIGHT_COLORS.border },
      })}
    >
      <Tab.Screen name="Recipes" component={RecipeStack} options={{ title: 'Recipes' }} />
      <Tab.Screen name="MealPlan" component={MealPlanStack} options={{ title: 'Meal Plan' }} />
      <Tab.Screen name="Shopping" component={ShoppingStack} options={{ title: 'Shopping' }} />
    </Tab.Navigator>
  );
}