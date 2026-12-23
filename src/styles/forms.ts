import { StyleSheet } from 'react-native';
import Colors from '../constants/colors';

const forms = StyleSheet.create({

  fieldLabel: {
    color: Colors.text.primary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 10,
  },

  fieldContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.glass.input,
    borderWidth: 1,
    borderColor: Colors.glass.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 15,
    minHeight: 55,
    marginBottom: 18,
  },

  fieldInput: {
    flex: 1,
    color: Colors.text.primary,
    fontSize: 14,
    marginLeft: 12,
  },

});

export default forms;