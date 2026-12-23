import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image, Dimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../constants/colors';
const financialYear = `${new Date().getFullYear()}-${new Date().getFullYear() + 1}`;
const { height, width } = Dimensions.get('window');
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';


export type RootStackParamList = {
    ProfileScreen: undefined;
    Notification: undefined;
    SearchScreen: undefined;
    FinancialYear: undefined;
};

const HeaderSection = ({ companyName = 'TechNest' }) => {
    type NavigationProp =
        NativeStackNavigationProp<RootStackParamList>;

    const navigation = useNavigation<NavigationProp>();

    const GoProfile = () => { navigation.navigate('ProfileScreen') };
    const GoNotification = () => { navigation.navigate('Notification') };
    const GoSearch = () => { navigation.navigate('SearchScreen') };
    const GoFinancialYear = () => { navigation.navigate('FinancialYear') };
    return (
        <View style={styles.container}>
            {/* Left Side */}
            <View>
                <TouchableOpacity style={styles.companyRow}>
                    <Text style={styles.companyName}>
                        {companyName}
                    </Text>

                    <MaterialDesignIcons
                        name="chevron-down"
                        size={20}
                        color={Colors.neutral.gray600}
                        style={{ marginLeft: 5 }}
                    />
                </TouchableOpacity>

                <Text style={styles.fyText}>
                    FY: {financialYear}
                </Text>
            </View>

            {/* Right Side */}
            <View style={styles.iconContainer}>

                <TouchableOpacity style={styles.iconButton} onPress={GoFinancialYear}>
                    <MaterialDesignIcons
                        name="calendar-month-outline"
                        size={24}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.iconButton} onPress={GoSearch}>
                    <MaterialDesignIcons
                        name="magnify"
                        size={24}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.iconButton} onPress={GoNotification}>
                    <MaterialDesignIcons
                        name="bell-outline"
                        size={24}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>

                <TouchableOpacity style={styles.profileButton} onPress={GoProfile}>
                    <MaterialDesignIcons
                        name="account-circle"
                        size={34}
                        color="#FFFFFF"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
};


export default HeaderSection;


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#304A7D',
        paddingHorizontal: 5,
        paddingTop: 25,
        paddingBottom: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    companyRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    companyName: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '700',
        marginRight: 3,
    },

    fyText: {
        color: '#DCE8FF',
        fontSize: 12,
        marginTop: 4,
    },

    iconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    iconButton: {
        marginLeft: 14,
    },

    profileButton: {
        width: 34,
        height: 34,
        borderRadius: 17,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 14,
    },
});