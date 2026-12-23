import { StyleSheet } from 'react-native';
import Colors from '../constants/colors';

const buttons = StyleSheet.create({

  primary: {

    height: 56,

    borderRadius: 14,

    backgroundColor: Colors.orange[500],

    justifyContent: 'center',

    alignItems: 'center',

    marginTop: 15,

  },

  primaryText: {

    color: Colors.neutral.white,

    fontWeight: '700',

    fontSize: 16,

  },

});

export default buttons;