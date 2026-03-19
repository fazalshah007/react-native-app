import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '@/screens/Home/HomeScreen';
import DetailsScreen from '@/screens/Details/DetailScreen';

const Stack = createStackNavigator();

export const StackNavigation = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Home"
      screenOptions={{
        headerShown: true, // E-commerce ke liye header zaroori hai
        headerStyle: { backgroundColor: '#f4511e' },
        headerTintColor: '#fff',
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Our Shop' }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Product Details' }} />
    </Stack.Navigator>
  );
};