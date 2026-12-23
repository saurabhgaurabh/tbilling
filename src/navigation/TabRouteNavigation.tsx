
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View, Text} from 'react-native';

import Colors from '../constants/colors';
import DashboardScreen from '../features/dashboard/screens/DashboardScreen';
import profileScreen from '../features/profile/screens/profileScreen';
import PartyScreen from '../features/parties/PartyScreen';

const Tab = createBottomTabNavigator();

const TabRouteNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.orange[500],
        tabBarInactiveTintColor: Colors.neutral.gray500,
        tabBarStyle: {
          backgroundColor: Colors.neutral.white,
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopColor: Colors.neutral.gray200,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}>
      <Tab.Screen name="DashboardTab" component={DashboardScreen} options={{title: 'Dashboard', tabBarLabel: 'Dashboard'}}/>
      <Tab.Screen name="Profile" component={profileScreen} options={{title: 'Profile', tabBarLabel: 'Profile'}}/>
      <Tab.Screen name="Party" component={PartyScreen} options={{title: 'Party', tabBarLabel: 'Party'}}/>
    </Tab.Navigator>
  );
};

export default TabRouteNavigation;
