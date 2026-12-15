import { View, Text } from 'react-native'
import React from 'react'
import AuthNavigator from './src/navigation/AuthNavigator'
import { NavigationContainer } from '@react-navigation/native'


const App = () => {
  return (
    <NavigationContainer>
      <AuthNavigator />
    </NavigationContainer>
  )
}

export default App