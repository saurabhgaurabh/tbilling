// import { StyleSheet } from 'react-native';
// import Colors from '../constants/colors';

// const layout = StyleSheet.create({

//   flex1: {
//     flex: 1,
//   },

//   screen: {
//     flex: 1,
//     backgroundColor: Colors.background.secondary,
//   },

//   screenDark: {
//     flex: 1,
//     backgroundColor: Colors.background.primary,
//   },

//   safeArea: {
//     flex: 1,
//   },

//   content: {
//     flex: 1,
//     paddingHorizontal: 16,
//   },

//   row: {
//     flexDirection: 'row',
//   },

//   rowCenter: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },

//   rowBetween: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   center: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

// });

// export default layout;

import { StyleSheet } from 'react-native';
import Colors from '../constants/colors';

const layout = StyleSheet.create({

  flex1: {
    flex: 1,
  },

  screen: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },

  screenDark: {
    flex: 1,
    backgroundColor: Colors.navy[900],
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 35,
    justifyContent: 'center',
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  row: {
    flexDirection: 'row',
  },

  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

});

export default layout;