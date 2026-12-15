
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    Pressable,
    Image,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import styles from '../../../styles/StyleCss';
import { useNavigation } from '@react-navigation/native';
import { AuthStackParamList } from '../../../navigation/AuthNavigator';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;


const LoginScreen = ({navigation}: Props) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    // const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#080F27" />

            <View style={styles.glowOne} />
            <View style={styles.glowTwo} />

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled">

                    <View style={styles.header}>
                        {/* <Image
              source={require('../../../assets/images/technest-logo.webp')}
              style={styles.logo}
              resizeMode="contain"
            /> */}

                        <Text style={styles.heading}>Welcome Back!</Text>
                        <Text style={styles.subtitle}>
                            Sign in to your TechNest Billing account
                        </Text>
                    </View>

                    <View style={styles.glassCard}>
                        <Text style={styles.label}>Email Address</Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputIcon}>✉</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your email"
                                placeholderTextColor="#8D9CC3"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>

                        <Text style={styles.label}>Password</Text>

                        <View style={styles.inputContainer}>
                            <Text style={styles.inputIcon}>🔒</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your password"
                                placeholderTextColor="#8D9CC3"
                                secureTextEntry={!showPassword}
                                value={password}
                                onChangeText={setPassword}
                            />
                            <Pressable onPress={() => setShowPassword(!showPassword)}>
                                <Text style={styles.showPassword}>
                                    {showPassword ? 'Hide' : 'Show'}
                                </Text>
                            </Pressable>
                        </View>

                        <Pressable style={styles.forgotButton}>
                            <Text style={styles.forgotText}>Forgot Password?</Text>
                        </Pressable>

                        <TouchableOpacity
                            style={styles.loginButton}
                            onPress={() => navigation.navigate('MainTab')}>
                            <Text style={styles.loginButtonText}>Sign In  →</Text>
                        </TouchableOpacity>

                        <Text style={styles.secureText}>
                            Secure billing • Manage your business
                        </Text>
                    </View>

                    <Text style={styles.footer}>
                        © 2026 TechNest. All rights reserved.
                    </Text>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};



export default LoginScreen;
