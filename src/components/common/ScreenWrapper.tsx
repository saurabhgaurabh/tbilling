import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

import Colors from '../../constants/colors';
import layout from '../../styles/layout';

interface Props {
  children: React.ReactNode;
  scroll?: boolean;
}

const ScreenWrapper = ({
  children,
  scroll = true,
}: Props) => {

  if (scroll) {
    return (
      <SafeAreaView style={layout.screenDark}>
        <StatusBar
          barStyle="light-content"
        />
        <KeyboardAvoidingView
          style={layout.flex1}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={layout.content}>
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={layout.screenDark}>
      <StatusBar
        barStyle="light-content"
      />
      {children}
    </SafeAreaView>
  );
};

export default ScreenWrapper;