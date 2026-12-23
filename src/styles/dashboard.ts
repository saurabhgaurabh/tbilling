import { StyleSheet } from 'react-native';
import Colors from '../constants/colors';

const dashboard = StyleSheet.create({

  // ==========================
  // Business Operation Card
  // ==========================

  businessContainer: {
    backgroundColor: Colors.neutral.white,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 18,
    padding: 16,
    elevation: 3,
    gap: 10,
    // IOS Shadow
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  // ==========================
  // Header
  // ==========================

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  // ==========================
  // Body
  // ==========================

  contentRow: {
    flexDirection: 'row',
    gap: 12,
  },

  rightColumn: {
    flex: 1,
    justifyContent: 'space-between',
  },

  // ==========================
  // Cards
  // ==========================

  saleCard: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: '#EAF5E2',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 14,
  },

  purchaseCard: {
    backgroundColor: '#EEF9DB',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
  },

  expenseCard: {
    backgroundColor: '#FFF3E3',
    borderRadius: 18,
    padding: 14,
  },

  // ==========================
  // Icons
  // ==========================

  iconCircleYellow: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#D6E8B4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  iconCircleBlue: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#DDF3B4',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconCircleRed: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FCE2BE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // ==========================
  // Text
  // ==========================

  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.neutral.gray700,
    marginBottom: 6,
  },

  amount: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.neutral.gray900,
  },

  smallTitle: {
    fontSize: 13,
    color: Colors.neutral.gray600,
  },

  smallAmount: {
    marginTop: 4,
    fontSize: 17,
    fontWeight: '700',
    color: Colors.neutral.gray900,
  },

  // ==========================
  // Helpers
  // ==========================

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

});

export default dashboard;