import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../features/auth/screens/LoginScreen';
import TabRouteNavigation from './TabRouteNavigation';
import DrawerNavigator from './DrawerNavigator';
import AddCustomerScreen from '../features/customers/screens/AddCustomerScreen';
import AddItemsScreen from '../features/Items/screens/AddItemsScreen';

export type AuthStackParamList = {
    Login : undefined;
    MainTab : undefined;
    AddCustomerScreen : undefined;
    AddItemsScreen : undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MainTab" component={TabRouteNavigation}/>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="AddCustomerScreen" component={AddCustomerScreen} />
      <Stack.Screen name="AddItemsScreen" component={AddItemsScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;