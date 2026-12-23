import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import Colors from '../../constants/colors';
import forms from '../../styles/forms';

interface Props extends TextInputProps {
  label: string;
  icon: string;
}

const AppInput = ({ label, icon, ...props }: Props) => {
  return (
    <>
      <Text style={forms.fieldLabel}>{label}</Text>

      <View style={forms.fieldContainer}>
        <MaterialDesignIcons
          name={icon}
          size={20}
          color={Colors.text.secondary}
        />

        <TextInput
          style={forms.fieldInput}
          placeholderTextColor={Colors.text.secondary}
          {...props}
        />
      </View>
    </>
  );
};

export default AppInput;