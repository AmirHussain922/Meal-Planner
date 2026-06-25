import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import OnboardingStack from './navigation/OnboardingStack';
import AuthStack from './navigation/AuthStack';
import AppNavigator from './navigation/AppNavigator';

const RootStack = createStackNavigator();

function RootNavigator() {
  const { user, loading } = useAuth();
  
  if (loading) return null;
  
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <>
          <RootStack.Screen name="Onboarding" component={OnboardingStack} />
          <RootStack.Screen name="Auth" component={AuthStack} />
        </>
      ) : (
        <RootStack.Screen name="App" component={AppNavigator} />
      )}
    </RootStack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <RootNavigator />
        </NavigationContainer>
      </AppProvider>
    </AuthProvider>
  );
}