import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../features/dashboard/screens/DashboardScreen';

export type AuthStackParamList = {
    Dashboard: undefined;
};


const Stack = createNativeStackNavigator<AuthStackParamList>();

const HomeStack = () => {
  return (
   <Stack.Navigator>
    <Stack.Screen name="Dashboard" component={DashboardScreen}/>
   </Stack.Navigator>
  )
}

export default HomeStack