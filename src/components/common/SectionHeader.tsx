import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import layout from '../../styles/layout';
import Colors from '../../constants/colors';
import styles from '../../styles/StyleCss';
import common from '../../styles/common';

interface Props {
    title: string;
    actionText?: string;
    onPress?: () => void;
}

const SectionHeader = ({ title, actionText, onPress, }: Props) => {
    return (
        <View style={layout.rowBetween}>
            <Text style={common.sectionTitle}>
                {title}
            </Text>
            {actionText && (
                <TouchableOpacity
                    style={common.filterButton}
                    onPress={onPress}>
                    <Text style={styles.filterText}>
                        {actionText}
                    </Text>
                    <MaterialDesignIcons
                        name="chevron-down"
                        size={18}
                        color={Colors.neutral.gray700}
                    />
                </TouchableOpacity>
            )}
        </View>
    );
};

export default SectionHeader;