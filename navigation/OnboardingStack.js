import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/Onboarding/SplashScreen';
import GetStartedScreen from '../screens/Onboarding/GetStartedScreen';
import InfoScreen1 from '../screens/Onboarding/InfoScreen1';
import InfoScreen2 from '../screens/Onboarding/InfoScreen2';
import InfoScreen3 from '../screens/Onboarding/InfoScreen3';

const Stack = createStackNavigator();

export default function OnboardingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="GetStarted" component={GetStartedScreen} />
      <Stack.Screen name="Info1" component={InfoScreen1} />
      <Stack.Screen name="Info2" component={InfoScreen2} />
      <Stack.Screen name="Info3" component={InfoScreen3} />
    </Stack.Navigator>
  );
}