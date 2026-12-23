import { StyleSheet } from 'react-native';
import Colors from '../constants/colors';

const cards = StyleSheet.create({

  dashboardCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },
  // Small Metric Card (Purchase / Expense)
  metricCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },

  // Large Icon
  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  // Small Icon
  smallIconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },


  glassCard: {
    backgroundColor: Colors.glass.background,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.glass.border,
    padding: 20,
  },

  summaryCard: {
    borderRadius: 16,
    padding: 16,
  },
  metricSubtitle: {
    fontSize: 15
  },
  metricAmount: {
    fontSize: 15
  },
  metricTitle:{
    fontSize: 15
  },
  metricValue:{
    fontSize: 15
  },

});

export default cards;