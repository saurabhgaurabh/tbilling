import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import { AuthStackParamList } from '../../../navigation/AuthNavigator';

import Colors from '../../../constants/colors';

import layout from '../../../styles/layout';
import forms from '../../../styles/forms';
import buttons from '../../../styles/buttons';
import AppInput from '../../../components/forms/AppInput';
import PasswordInput from '../../../components/forms/PasswordInput';
import PrimaryButton from '../../../components/buttons/PrimaryButton';
import styles from '../styles/login.styles';


type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const LoginScreen = ({ navigation }: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={layout.screenDark}>
      <StatusBar barStyle="light-content" />
      <View style={styles.backgroundGlowTop} />
      <View style={styles.backgroundGlowBottom} />
      <KeyboardAvoidingView
        style={layout.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}>
          {/* Header */}
          <View style={styles.pageHeader}>
            <Text style={styles.pageTitle}>
              Welcome Back!
            </Text>
            <Text style={styles.pageSubtitle}>
              Sign in to your TechNest Billing account
            </Text>
          </View>
          {/* Login Card */}
          <View style={styles.loginCard}>
            <AppInput
              label="Email Address"
              icon="email-outline"
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
            />
            <Pressable>
              <Text style={styles.forgotPassword}>
                Forgot Password?
              </Text>
            </Pressable>
            <PrimaryButton
              title="Sign In"
              onPress={() => navigation.navigate('MainTab')}
            />
            <Text style={styles.securityText}>
              Secure billing • Manage your business
            </Text>
          </View>
          <Text style={styles.footerText}>
            © 2026 TechNest. All rights reserved.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default LoginScreen;