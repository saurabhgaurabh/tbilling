import { StyleSheet } from 'react-native';
import Colors from '../constants/colors';

const cards = StyleSheet.create({

  dashboardCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    padding: 16,
    elevation: 3,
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

});

export default cards;