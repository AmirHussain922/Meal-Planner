import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import RecipeListScreen from '../screens/Recipes/RecipeListScreen';
import RecipeDetailScreen from '../screens/Recipes/RecipeDetailScreen';
import AddRecipeScreen from '../screens/Recipes/AddRecipeScreen';
import EditRecipeScreen from '../screens/Recipes/EditRecipeScreen';

const Stack = createStackNavigator();

export default function RecipeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="RecipeList" component={RecipeListScreen} options={{ title: 'Recipes' }} />
      <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} options={{ title: 'Details' }} />
      <Stack.Screen name="AddRecipe" component={AddRecipeScreen} options={{ title: 'New Recipe' }} />
      <Stack.Screen name="EditRecipe" component={EditRecipeScreen} options={{ title: 'Edit Recipe' }} />
    </Stack.Navigator>
  );
}
