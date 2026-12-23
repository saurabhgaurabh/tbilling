import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, TextInputProps } from 'react-native';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import Colors from '../../constants/colors';
import forms from '../../styles/forms';

interface Props extends TextInputProps {
    label: string;
}

const PasswordInput = ({ label, ...props }: Props) => {
    const [show, setShow] = useState(false);
    return (
        <>
            <Text style={forms.fieldLabel}>{label}</Text>
            <View style={forms.fieldContainer}>
                <MaterialDesignIcons
                    name="lock-outline"
                    size={20}
                    color={Colors.text.secondary}
                />
                <TextInput
                    style={forms.fieldInput}
                    secureTextEntry={!show}
                    placeholderTextColor={Colors.text.secondary}
                    {...props}
                />
                <Pressable onPress={() => setShow(!show)}>
                    <MaterialDesignIcons
                        name={show ? 'eye-off-outline' : 'eye-outline'}
                        size={22}
                        color={Colors.orange[500]}
                    />
                </Pressable>
            </View>
        </>
    );
};

export default PasswordInput;