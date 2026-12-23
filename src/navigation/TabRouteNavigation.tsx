
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text } from 'react-native';
import Colors from '../constants/colors';
import MenuStack from './MenuStack';
import ItemsStack from './ItemsStack';
import MoreStack from './MoreStack';
import TabBarTheme from '../theme/tabBarTheme';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import PartyStack from './PartyStack';
import DashboardStack from './DashboardStack';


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
        // tabBarActiveBackgroundColor: TabBarTheme.tabBarActiveBackgroundColor
      }}>
      <Tab.Screen name="DashboardTab" component={DashboardStack} options={{
        tabBarLabel: 'Dashboard',
        tabBarIcon: ({ color, focused }) => (
          <MaterialDesignIcons
            name={focused ? "view-dashboard" : "view-dashboard-outline"}
            size={24}
            color={color}
          />
        ),
      }} />
      <Tab.Screen name="Party" component={PartyStack} options={{
        tabBarLabel: 'Paries',
        tabBarIcon: ({ color, size, focused }) => (
          <MaterialDesignIcons
            name={focused ? 'account-group' : 'account-group-outline'}
            color={color}
            size={size}
          />
        ),
      }} />
      <Tab.Screen name="Menu" component={MenuStack} options={{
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
