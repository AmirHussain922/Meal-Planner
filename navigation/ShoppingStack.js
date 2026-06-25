import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ShoppingListScreen from '../screens/Shopping/ShoppingListScreen';
import AddShoppingItemScreen from '../screens/Shopping/AddShoppingItemScreen';

const Stack = createStackNavigator();

export default function ShoppingStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ShoppingList" component={ShoppingListScreen} options={{ title: 'Shopping List' }} />
      <Stack.Screen name="AddItem" component={AddShoppingItemScreen} options={{ title: 'Add Item' }} />
    </Stack.Navigator>
  );
}
