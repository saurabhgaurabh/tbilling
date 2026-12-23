import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity, Image, Dimensions
} from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import Colors from '../../constants/colors';
const { height, width } = Dimensions.get('window');

const BusinessOperationsCard = () => {
    return (
        <View style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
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

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        marginHorizontal: 12,
        marginTop: 15,
        borderRadius: 15,
        padding: 12,
        elevation: 3,
    },

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },

    title: {
        fontSize: 15,
        fontWeight: '700',
        color: '#2D2F33',
    },

    filterBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
    },

    filterText: {
        fontSize: 11,
        marginRight: 5,
        color: '#2D2F33',
    },

    contentRow: {
        flexDirection: 'row',
    },

    saleCard: {
        backgroundColor: '#e5f0dd',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        paddingVertical: 20,
    },

    purchaseCard: {
        backgroundColor: '#edfcd3',
        borderRadius: 15,
        padding: 12,
        marginBottom: 10,
    },

    expenseCard: {
        borderRadius: 15,
        padding: 12,
        backgroundColor: '#faf0df',
    },

    iconCircleYellow: {
        width: width * 0.11,
        height: height * 0.05,
        borderRadius: 19,
        backgroundColor: '#c3d69d',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },

    iconCircleBlue: {
        width: 34,
        height: 34,
        borderRadius: 18,
        backgroundColor: '#d8f3aa',
        justifyContent: 'center',
        alignItems: 'center',
    },

    iconCircleRed: {
        width: 34,
        height: 34,
        borderRadius: 18,
        backgroundColor: '#f7daa9',
        justifyContent: 'center',
        alignItems: 'center',
    },

    cardTitle: {
        fontSize: 13,
        color: '#2D2F33',
        marginBottom: 6,
    },

    amount: {
        fontSize: 22,
        fontWeight: '700',
        color: '#2D2F33',
    },

    smallTitle: {
        fontSize: 12,
        color: '#2D2F33',
    },

    smallAmount: {
        fontSize: 15,
        fontWeight: '700',
        color: '#2D2F33',
        marginTop: 4,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});