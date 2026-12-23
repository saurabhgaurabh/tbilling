import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps } from 'react-native';

import buttons from '../../styles/buttons';

interface Props extends TouchableOpacityProps {
  title: string;
}

const PrimaryButton = ({ title, ...props }: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={buttons.primary}
      {...props}>

      <Text style={buttons.primaryText}>
        {title}
      </Text>

    </TouchableOpacity>
  );
};

export default PrimaryButton;