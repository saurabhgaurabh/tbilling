import Colors from '../constants/colors';

export const Shadow = {
  sm: {
    shadowColor: Colors.common.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },

  md: {
    shadowColor: Colors.common.shadow,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 6,
  },

  lg: {
    shadowColor: Colors.common.shadow,
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.12,
    shadowRadius: 22,
    elevation: 10,
  },
  xl: {
    shadowColor: Colors.common.shadow,
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.16,
    shadowRadius: 28,
    elevation: 20,
  },
};