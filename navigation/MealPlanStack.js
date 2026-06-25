import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import MealPlanScreen from '../screens/mealplan/MealPlanScreen';
import DayDetailScreen from '../screens/mealplan/DayDetailScreen';
import AddMealScreen from '../screens/mealplan/AddMealScreen';

const Stack = createStackNavigator();

export default function MealPlanStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MealPlan" component={MealPlanScreen} options={{ title: 'Meal Planner' }} />
      <Stack.Screen name="DayDetail" component={DayDetailScreen} options={{ title: 'Day Plan' }} />
      <Stack.Screen name="AddMeal" component={AddMealScreen} options={{ title: 'Add Meal' }} />
    </Stack.Navigator>
  );
}