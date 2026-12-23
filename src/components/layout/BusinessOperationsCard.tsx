import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity, Image, Dimensions
} from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import Colors from '../../constants/colors';
import styles from '../../styles/StyleCss';
const { height, width } = Dimensions.get('window');


const BusinessOperationsCard = () => {
    return (
        <View style={styles.businessCardcontainer}>

            {/* Header */}
            <View style={styles.bscardheader}>
                <Text style={styles.title}>
                    Business Operations
                </Text>

                <TouchableOpacity style={styles.filterBtn}>
                    <Text style={styles.filterText}>
                        Current month
                    </Text>

                    <MaterialDesignIcons
                        name="menu"
                        size={24}
                        color={Colors.neutral.gray700}
                    />
                </TouchableOpacity>
            </View>

            {/* Content */}
            <View style={styles.contentRow}>

                {/* Total Sale */}
                <View style={[styles.saleCard, { flex: 1 }]}>
                    <View style={styles.iconCircleYellow}>
                        <MaterialDesignIcons
                            name="file-document-outline"
                            size={24}
                            color="#97B45E"
                        />
                    </View>

                    <Text style={styles.cardTitle}>
                        Total Sale
                    </Text>

                    <Text style={styles.amount}>
                        ₹ 0.00
                    </Text>
                </View>

                {/* Right Side */}
                <View style={{ flex: 1 }}>

                    {/* Purchase */}
                    <View style={styles.purchaseCard}>
                        <View style={styles.row}>
                            <View>
                                <Text style={styles.smallTitle}>
                                    Total Purchase
                                </Text>

                                <Text style={styles.smallAmount}>
                                    ₹ 0.00
                                </Text>
                            </View>

                            <View style={styles.iconCircleBlue}>
                                <MaterialDesignIcons
                                    name="cart-outline"
                                    size={22}
                                    color="#91da15"
                                />
                            </View>
                        </View>
                    </View>

                    {/* Expense */}
                    <View style={styles.expenseCard}>
                        <View style={styles.row}>
                            <View>
                                <Text style={styles.smallTitle}>
                                    Total Expenses
                                </Text>

                                <Text style={styles.smallAmount}>
                                    ₹ 0.00
                                </Text>
                            </View>

                            <View style={styles.iconCircleRed}>
                                <MaterialDesignIcons
                                    name="trending-up"
                                    size={22}
                                    color={Colors.orange[500]}
                                />
                            </View>
                        </View>
                    </View>
                </View>
            </View>

        </View>
    );
};

export default BusinessOperationsCard;

