import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import AddItemsScreen from '../features/Items/screens/AddItemsScreen';

export type AuthStackParamList = {
    Items: undefined;
};
const Stack = createNativeStackNavigator<AuthStackParamList>();

const ItemsStack = () => {
  return (
   <Stack.Navigator screenOptions={{ headerShown: false}}>
        <Stack.Screen name="Items" component={AddItemsScreen}/>
   </Stack.Navigator>
  )
}

export default ItemsStack