import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import profileScreen from '../features/profile/screens/profileScreen'

export type AuthStackParamList = {
    Profile: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const ProfileStack = () => {
  return (
   <Stack.Navigator>
        <Stack.Screen name="Profile" component={profileScreen}/>
   </Stack.Navigator>
  )
}

export default ProfileStack