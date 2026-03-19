import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { StackNavigation } from './StackNavigation';

const Drawer = createDrawerNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator screenOptions={{ headerShown: false }}>
        {/* Is 'Main' screen ke andar hamara poora Stack chal raha hoga */}
        <Drawer.Screen name="Main" component={StackNavigation} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;