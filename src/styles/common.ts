import { StyleSheet } from 'react-native';
import Colors from '../constants/colors';

const styles = StyleSheet.create({

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.neutral.gray900,
  },

  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  filterText: {
    fontSize: 12,
    color: Colors.neutral.gray700,
    marginRight: 5,
  },

});

export default styles;