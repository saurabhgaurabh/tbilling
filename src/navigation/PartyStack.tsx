import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import PartyScreen from '../features/parties/screens/PartyScreen';

export type AuthStackParamList = {
    Party: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const PartyStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Party" component={PartyScreen}/>
    </Stack.Navigator>
  )
}

export default PartyStack