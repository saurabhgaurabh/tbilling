import React from 'react';
import { View } from 'react-native';
import SectionHeader from '../common/SectionHeader';
import DashboardCard from '../cards/DashboardCard';
import MetricCard from '../cards/MetrialCard';
import dashboard from '../../styles/dashboard';


const BusinessOperationsCard = () => {

    return (
        <View style={dashboard.businessContainer}>
            <SectionHeader
                title="Business Operations"
                actionText="Current Month"
            />
            <View style={dashboard.contentRow}>
                <DashboardCard
                    title="Total Sale"
                    amount="₹ 0.00"
                    icon="file-document-outline"
                    iconColor="#97B45E"
                    backgroundColor="#DDEFC9"
                />
                <View style={{ flex: 1 }}>
                    <MetricCard
                        title="Total Purchase"
                        amount="₹ 0.00"
                        icon="cart-outline"
                        iconColor="#7DBA28"
                        backgroundColor="#E8F8D7"
                    />
                    <MetricCard
                        title="Total Expenses"
                        amount="₹ 0.00"
                        icon="trending-up"
                        iconColor="#F39C12"
                        backgroundColor="#FFF3DA"
                    />
                </View>
            </View>
        </View>
    )

}

export default BusinessOperationsCard;