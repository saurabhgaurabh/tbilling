
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';

import Colors from '../constants/colors';
import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import MenuScreen from '../features/Menus/screens/MenuScreen';
import PartyScreen from '../features/parties/screens/PartyScreen';
import ItemsStack from './ItemsStack';
import MoreStack from './MoreStack';
import TabBarTheme from '../theme/tabBarTheme';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';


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
      <Tab.Screen name="DashboardTab" component={DashboardScreen} options={{
        tabBarLabel: 'Dashboard',
        tabBarIcon: ({ color, focused }) => (
          <MaterialDesignIcons
            name={focused ? "view-dashboard" : "view-dashboard-outline"}
            size={24}
            color={color}
          />
        ),
      }} />
      <Tab.Screen name="Party" component={PartyScreen} options={{
        tabBarLabel: 'Paries',
        tabBarIcon: ({ color, size, focused }) => (
          <MaterialDesignIcons
            name={focused ? 'account-group' : 'account-group-outline'}
            color={color}
            size={size}
          />
        ),
      }} />
      <Tab.Screen name="Profile" component={MenuScreen} options={{
        tabBarLabel: 'Menu',
        tabBarIcon: ({ color, size, focused }) => (
          <MaterialDesignIcons
            name={focused ? 'apps' : 'apps'}
            color={color}
            size={size}
          />
        ),
      }} />
      <Tab.Screen name="Items" component={ItemsStack} options={{
        tabBarLabel: 'Item',
        tabBarIcon: ({ color, size, focused }) => (
          <MaterialDesignIcons
            name={focused ? 'package-variant' : 'package-variant-closed'}
            color={color}
            size={size}
          />
        ),
      }} />
      <Tab.Screen name="More" component={MoreStack} options={{
        tabBarLabel: 'More',
        tabBarIcon: ({ color, size, focused }) => (
          <MaterialDesignIcons
            name={focused ? 'dots-horizontal-circle' : 'dots-horizontal-circle-outline'}
            color={color}
            size={size}
          />
        ),
      }} />
    </Tab.Navigator>
  );
};

export default TabRouteNavigation;
