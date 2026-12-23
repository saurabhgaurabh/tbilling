
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View, Text} from 'react-native';

import Colors from '../constants/colors';
import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import MenuScreen from '../features/Menus/screens/MenuScreen';
import PartyScreen from '../features/parties/screens/PartyScreen';
import ItemsStack from './ItemsStack';
import MoreStack from './MoreStack';
import TabBarTheme from '../theme/tabBarTheme';
import { Shadow } from '../theme/shadows';


const Tab = createBottomTabNavigator();

const TabRouteNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, 
        tabBarHideOnKeyboard: true,
        tabBarActiveTintColor: TabBarTheme.activeColor,
        tabBarInactiveTintColor: TabBarTheme.inactiveColor,
        tabBarStyle: TabBarTheme.style,
        tabBarActiveBackgroundColor: TabBarTheme.tabBarActiveBackgroundColor
      }}>
      <Tab.Screen name="DashboardTab" component={DashboardScreen} options={{tabBarLabel: 'Dashboard'}}/>
      <Tab.Screen name="Party" component={PartyScreen} options={{ tabBarLabel: 'Paries'}}/>
      <Tab.Screen name="Profile" component={MenuScreen} options={{tabBarLabel: 'Menu'}}/>
      <Tab.Screen name="Items" component={ItemsStack} options={{ tabBarLabel: 'Item'}}/>
      <Tab.Screen name="More" component={MoreStack} options={{ tabBarLabel: 'More'}}/>
    </Tab.Navigator>
  );
};

export default TabRouteNavigation;
