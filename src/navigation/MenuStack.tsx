import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MenuScreen from '../features/Menus/screens/MenuScreen';

export type AuthStackParamList = {
    Menu: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const ProfileStack = () => {
  return (
   <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Menu" component={MenuScreen}/>
   </Stack.Navigator>
  )
}

export default ProfileStack