import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import dashboard from '../../styles/dashboard';
import SectionHeader from '../common/SectionHeader';

// 👇 Apna actual RootStackParamList yahan import karo
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type QuickAction = {
  id: number;
  title: string;
  screen: keyof RootStackParamList;
  icon: React.ComponentProps<typeof MaterialDesignIcons>['name'];
  color: string;
};

const actions: QuickAction[] = [
  {
    id: 1,
    title: 'Sale',
    screen: 'AddCustomerScreen',
    icon: 'cash-register',
    color: '#4CAF50',
  },
  {
    id: 2,
    title: 'Purchase',
    screen: 'PurchaseScreen',
    icon: 'cart-outline',
    color: '#3F8CFF',
  },
  {
    id: 3,
    title: 'Payments',
    screen: 'PaymentsScreen',
    icon: 'credit-card-outline',
    color: '#FF9800',
  },
  {
    id: 4,
    title: 'Customers',
    screen: 'CustomersScreen',
    icon: 'account-group-outline',
    color: '#9C27B0',
  },
  {
    id: 5,
    title: 'Vendors',
    screen: 'VendorsScreen',
    icon: 'store-outline',
    color: '#009688',
  },
  {
    id: 6,
    title: 'Items',
    screen: 'AddItemsScreen',
    icon: 'package-variant-closed',
    color: '#607D8B',
  },
  {
    id: 7,
    title: 'Invoice',
    screen: 'InvoiceScreen',
    icon: 'file-document-outline',
    color: '#795548',
  },
  {
    id: 8,
    title: 'Settings',
    screen: 'SettingsScreen',
    icon: 'cog-outline',
    color: '#757575',
  },
];

const QuickActionSection = () => {

const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (

    <View style={dashboard.businessContainer}>

      <SectionHeader
        title="Quick Actions"
      />

      <View style={dashboard.grid}>

        {actions.map(item => (

          <TouchableOpacity
            key={item.id}
            style={dashboard.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate(item.screen)}
          >

            <View
              style={[
                dashboard.QuickIconContainer,
                {
                  backgroundColor: `${item.color}20`,
                },
              ]}>

              <MaterialDesignIcons
                name={item.icon}
                size={30}
                color={item.color}
              />

            </View>

            <Text style={dashboard.QuickTitle}>
              {item.title}
            </Text>

          </TouchableOpacity>

        ))}

      </View>

    </View>

  );
};

export default QuickActionSection;