import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MooreScreen from '../features/More/screens/MooreScreen';

export type AuthStackParamList = {
    More: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const MoreStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="More" component={MooreScreen}/>
    </Stack.Navigator>
  )
}

export default MoreStack