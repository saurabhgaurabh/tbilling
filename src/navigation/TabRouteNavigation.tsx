
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {View, Text} from 'react-native';

import Colors from '../constants/colors';

const Tab = createBottomTabNavigator();

const DashboardScreen = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <Text>Dashboard Screen</Text>
  </View>
);

const CustomersScreen = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <Text>Customers Screen</Text>
  </View>
);

const ProductsScreen = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <Text>Products Screen</Text>
  </View>
);

const InvoicesScreen = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <Text>Invoices Screen</Text>
  </View>
);

const ProfileScreen = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <Text>Profile Screen</Text>
  </View>
);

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

      <Tab.Screen
        name="DashboardTab"
        component={DashboardScreen}
        options={{title: 'Dashboard', tabBarLabel: 'Home'}}
      />

      <Tab.Screen
        name="CustomersTab"
        component={CustomersScreen}
        options={{title: 'Customers'}}
      />

      <Tab.Screen
        name="ProductsTab"
        component={ProductsScreen}
        options={{title: 'Products'}}
      />

      <Tab.Screen
        name="InvoicesTab"
        component={InvoicesScreen}
        options={{title: 'Invoices'}}
      />

      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{title: 'Profile'}}
      />

    </Tab.Navigator>
  );
};

export default TabRouteNavigation;
