import React from 'react';
import { View, Text } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import layout from '../../styles/layout';
import styles from '../../styles/StyleCss';
import cards from '../../styles/cards';
// import typography from '../../styles/typography';


interface Props {
    title: string;
    amount: string;
    icon: string;
    iconColor: string;
    backgroundColor: string;
}
const MetricCard = ({ title, amount, icon, iconColor, backgroundColor }: Props) => {
    return (
        <View style={cards.metricCard}>
            <View style={layout.rowBetween}>
                <View>
                    <Text style={cards.metricSubtitle}>
                        {title}
                    </Text>
                    <Text style={cards.metricAmount}>
                        {amount}
                    </Text>
                </View>
                <View style={[cards.smallIconWrapper, { backgroundColor }]}>
                    <MaterialDesignIcons
                        name={icon}
                        size={22}
                        color={iconColor}
                    />
                </View>
            </View>
        </View>
    )
}

export default MetricCard;