import { View, Text, StatusBar, ScrollView } from 'react-native'
import React from 'react'
import Colors from '../../../constants/colors'
import AppStatusBar from '../../../components/common/AppStatusBar'
import HeaderSection from '../../../components/layout/HeaderSection'
import BusinessOperationsCard from '../../../components/layout/BusinessOperationsCard'
import QuickActionSection from '../../../components/layout/QuickActionSection'


const DashboardScreen = () => {
  return (
    <>
      <View style={{ backgroundColor: Colors.navy[100], }}>
        {/* <AppStatusBar> */}
        <View
        >
          <HeaderSection companyName="TechNest Billing"
            financialYear={`${new Date().getFullYear()}-${new Date().getFullYear() + 1}`} />
          <ScrollView showsVerticalScrollIndicator={false} >
            <BusinessOperationsCard />
            <QuickActionSection />
            {/* <BannerSection /> */}
            {/* <MainLogo /> */}
            {/* <LiveClock /> */}
            {/* <CompanyRights/> */}
          </ScrollView>
        </View>
        {/* </AppStatusBar> */}
      </View>
    </>
  )
}

export default DashboardScreen