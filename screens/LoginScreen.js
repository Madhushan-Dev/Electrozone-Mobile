/**
 * LoginScreen — Authenticates users with custom hook validation
 * (useLoginVerification) against admin@gmail.com / Admin@123 or registered accounts.
 */
import React, { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5, Ionicons, MaterialIcons } from '@expo/vector-icons';
import ElectroZoneLogo from '../components/ElectroZoneLogo';
import FormInput from '../components/FormInput';
import { COLORS, GRADIENTS, SHADOWS } from '../constants/theme';
import { ADMIN_ACCOUNT, useApp } from '../context/AppContext';
import { useLoginVerification } from '../hooks/useAuthVerification';

export default function LoginScreen({ navigation }) {
  const { verifyCredentials, loginUser } = useApp();
  const [showPassword, setShowPassword] = useState(false);

  const handleVerifiedLogin = useCallback(
    (account) => {
      loginUser(account);
      navigation.replace('MainTabs');
    },
    [loginUser, navigation]
  );

  const {
    values,
    touched,
    errors,
    rawErrors,
    authError,
    rememberMe,
    setRememberMe,
    setFieldValue,
    handleBlur,
    handleSubmit,
    fillAdminCredentials,
  } = useLoginVerification({
    verifyCredentials,
    onSuccess: handleVerifiedLogin,
  });

  const handleBiometricLogin = () => {
    const result = verifyCredentials(
      ADMIN_ACCOUNT.email,
      ADMIN_ACCOUNT.password
    );
    if (result.ok) {
      handleVerifiedLogin(result.account);
    }
  };

  const handleQuickLogin = (provider) => {
    loginUser({
      name: 'Guest',
      fullName: `${provider} Guest`,
      email: `guest.${provider.toLowerCase()}@electrozone.lk`,
      phone: '+94 77 456 7890',
      location: 'Vavuniya, SL',
    });
    navigation.replace('MainTabs');
  };

  const emailValid = touched.email && !rawErrors.email && values.email.length > 0;
  const passwordValid =
    touched.password && !rawErrors.password && values.password.length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#102348', '#0B1326', '#080D1B']}
        locations={[0, 0.35, 1]}
        style={styles.flex}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flex}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Top Glowing Brand Emblem + Curved Horizon Glow */}
            <View style={styles.heroHeader}>
              <View style={styles.glowHalo} />
              <ElectroZoneLogo size={76} />
              <LinearGradient
                colors={[
                  'transparent',
                  'rgba(56, 189, 248, 0.55)',
                  'transparent',
                ]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.horizonLine}
              />
            </View>

            {/* Title & Subtitle */}
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>
              Enter your credentials to power up your{'\n'}smart home shopping
            </Text>

            {/* Credential Error Banner */}
            {authError ? (
              <View style={styles.errorBanner}>
                <Ionicons
                  name="alert-circle"
                  size={18}
                  color={COLORS.danger}
                />
                <Text style={styles.errorBannerText}>{authError}</Text>
              </View>
            ) : null}

            {/* Email Input using reusable FormInput component */}
            <FormInput
              iconName="mail"
              placeholder="Email (admin@gmail.com)"
              value={values.email}
              onChangeText={(text) => setFieldValue('email', text)}
              onBlur={() => handleBlur('email')}
              error={errors.email}
              isValid={emailValid}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              height={52}
            />

            {/* Password Input using reusable FormInput component */}
            <FormInput
              iconName="lock"
              placeholder="Password"
              value={values.password}
              onChangeText={(text) => setFieldValue('password', text)}
              onBlur={() => handleBlur('password')}
              error={errors.password}
              isValid={passwordValid}
              secureTextEntry={!showPassword}
              showPasswordToggle
              passwordVisible={showPassword}
              onTogglePassword={() => setShowPassword((v) => !v)}
              autoCapitalize="none"
              height={52}
            />

            {/* Face ID Biometric Login Button */}
            <TouchableOpacity
              style={styles.biometricBtn}
              activeOpacity={0.8}
              onPress={handleBiometricLogin}
            >
              <MaterialIcons
                name="face-retouching-natural"
                size={20}
                color={COLORS.cyanBright}
              />
              <Text style={styles.biometricText}>Face ID biometric login</Text>
            </TouchableOpacity>

            {/* Remember me & Forgot Password */}
            <View style={styles.optionsRow}>
              <TouchableOpacity
                style={styles.rememberRow}
                onPress={() => setRememberMe((v) => !v)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    rememberMe && styles.checkboxChecked,
                  ]}
                >
                  {rememberMe && (
                    <Ionicons name="checkmark" size={12} color="#0A1020" />
                  )}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={fillAdminCredentials}>
                <Text style={styles.forgotText}>Use Admin Demo</Text>
              </TouchableOpacity>
            </View>

            {/* SIGN IN Primary Gradient CTA */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleSubmit}
              style={[styles.primaryCtaWrap, SHADOWS.cyanGlow]}
            >
              <LinearGradient
                colors={GRADIENTS.primaryButton}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.primaryCta}
              >
                <View style={styles.ctaSpacer} />
                <Text style={styles.primaryCtaText}>SIGN IN</Text>
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="#FFFFFF"
                  style={styles.ctaChevron}
                />
              </LinearGradient>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View style={styles.signupRow}>
              <Text style={styles.signupPrompt}>Don&apos;t have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>

            {/* Guest Quick Login Divider */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerLabel}>Guest Quick Login</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Social / Quick Login Buttons */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                style={styles.socialCircle}
                onPress={() => handleQuickLogin('Google')}
              >
                <FontAwesome5 name="google" size={18} color="#EA4335" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialCircle}
                onPress={() => handleQuickLogin('Apple')}
              >
                <Ionicons name="logo-apple" size={20} color="#F8FAFC" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.socialCircle}
                onPress={() => handleQuickLogin('Facebook')}
              >
                <FontAwesome5 name="facebook-f" size={18} color="#3B82F6" />
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#102348',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 32,
    justifyContent: 'center',
  },
  heroHeader: {
    alignItems: 'center',
    marginBottom: 22,
    position: 'relative',
  },
  glowHalo: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(34, 211, 238, 0.12)',
    top: -36,
  },
  horizonLine: {
    width: '92%',
    height: 2,
    borderRadius: 999,
    marginTop: 22,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 20,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: COLORS.dangerBg,
    borderWidth: 1,
    borderColor: 'rgba(244, 63, 94, 0.45)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  errorBannerText: {
    flex: 1,
    color: '#FDA4AF',
    fontSize: 12.5,
    lineHeight: 17,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceInput,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 12,
  },
  inputBoxError: {
    borderColor: COLORS.danger,
    marginBottom: 4,
  },
  inputBoxValid: {
    borderColor: 'rgba(74, 222, 128, 0.55)',
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
  },
  fieldErrorText: {
    color: '#FDA4AF',
    fontSize: 11.5,
    marginLeft: 4,
    marginBottom: 10,
  },
  biometricBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(20, 34, 62, 0.9)',
    borderWidth: 1,
    borderColor: '#29406B',
    borderRadius: 14,
    height: 50,
    gap: 10,
    marginTop: 4,
    marginBottom: 16,
  },
  biometricText: {
    color: '#E2E8F0',
    fontSize: 14.5,
    fontWeight: '500',
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.surface,
  },
  checkboxChecked: {
    backgroundColor: COLORS.cyanBright,
    borderColor: COLORS.cyanBright,
  },
  rememberText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  forgotText: {
    color: COLORS.cyanBright,
    fontSize: 13,
    fontWeight: '600',
  },
  primaryCtaWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 18,
  },
  primaryCta: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  ctaSpacer: {
    width: 18,
  },
  primaryCtaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  ctaChevron: {
    opacity: 0.9,
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },
  signupPrompt: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
  },
  signupLink: {
    color: COLORS.cyanBright,
    fontSize: 13.5,
    fontWeight: '700',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.borderSubtle,
  },
  dividerLabel: {
    color: COLORS.textMuted,
    fontSize: 12.5,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 18,
  },
  socialCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
