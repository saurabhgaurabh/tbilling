import React from 'react';
import { View, Text } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import styles from '../../styles/StyleCss';
import cards from '../../styles/cards';


interface Props {
  title: string;
  amount: string;
  icon: string;
  iconColor: string;
  backgroundColor: string;
}

const DashboardCard = ({ title, amount, icon, iconColor, backgroundColor }: Props) => {
  return (
    <View style={cards.dashboardCard}>
      <View style={[cards.iconWrapper, { backgroundColor }]}>
        <MaterialDesignIcons
          name={icon}
          size={24}
          color={iconColor}
        />
      </View>
      <Text style={cards.metricTitle}>
        {title}
      </Text>
      <Text style={cards.metricValue}>
        {amount}
      </Text>
    </View>
  )
}

export default DashboardCard;