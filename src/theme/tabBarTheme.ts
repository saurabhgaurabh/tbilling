import Colors from '../constants/colors';

const TabBarTheme = {
  height: 72,

  style: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 15,
    height: 72,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.65)',
    elevation: 0,
    shadowColor: Colors.common.shadow,
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    paddingTop: 8,
    paddingBottom: 10,
  },
  labelStyle: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 2,
  },
  activeColor: Colors.orange[500],
  inactiveColor: Colors.neutral.gray500,
  tabBarActiveBackgroundColor: 'rgba(232,90,40,0.12)',
  
};

export default TabBarTheme;