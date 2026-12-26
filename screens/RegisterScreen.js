/**
 * RegisterScreen — Account registration with real-time validation hooks
 * (useRegisterVerification), password strength meter, and AsyncStorage persistence.
 */
import React, { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import FormInput from '../components/FormInput';
import { COLORS, GRADIENTS, SHADOWS } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { useRegisterVerification } from '../hooks/useAuthVerification';

function PasswordRuleChip({ met, label }) {
  return (
    <View style={[styles.ruleChip, met && styles.ruleChipMet]}>
      <Ionicons
        name={met ? 'checkmark-circle' : 'ellipse-outline'}
        size={12}
        color={met ? COLORS.successText : COLORS.textMuted}
      />
      <Text style={[styles.ruleText, met && styles.ruleTextMet]}>{label}</Text>
    </View>
  );
}

export default function RegisterScreen({ navigation }) {
  const { emailExists, registerUser } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [createdAccount, setCreatedAccount] = useState(null);

  const handleVerifiedRegister = useCallback(
    (accountPayload) => {
      const created = registerUser(accountPayload);
      setCreatedAccount(created);
    },
    [registerUser]
  );

  const {
    values,
    agreed,
    touched,
    errors,
    rawErrors,
    passwordChecks,
    passwordStrength,
    setFieldValue,
    handleBlur,
    toggleAgreed,
    handleSubmit,
  } = useRegisterVerification({
    emailExists,
    onSuccess: handleVerifiedRegister,
  });

  const isFieldValid = (field) =>
    touched[field] && !rawErrors[field] && values[field].length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#0F1D3A', '#0A1020', '#080D1A']}
        locations={[0, 0.3, 1]}
        style={styles.flex}
      >
        {/* Top Bar matching mockup: REGISTER SCREEN */}
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={20} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>REGISTER SCREEN</Text>
          <View style={styles.topBarSpacer} />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flex}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.heading}>Create Account</Text>
            <Text style={styles.subheading}>Join the ElectroZone Family</Text>

            {/* Reusable validated FormInput fields */}
            <FormInput
              iconName="user"
              placeholder="Full Name"
              value={values.fullName}
              onChangeText={(text) => setFieldValue('fullName', text)}
              onBlur={() => handleBlur('fullName')}
              error={errors.fullName}
              isValid={isFieldValid('fullName')}
            />

            <FormInput
              iconName="mail"
              placeholder="Email Address"
              value={values.email}
              onChangeText={(text) => setFieldValue('email', text)}
              onBlur={() => handleBlur('email')}
              error={errors.email}
              isValid={isFieldValid('email')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <FormInput
              iconName="phone"
              placeholder="Phone Number (e.g. +94 77 456 7890)"
              value={values.phone}
              onChangeText={(text) => setFieldValue('phone', text)}
              onBlur={() => handleBlur('phone')}
              error={errors.phone}
              isValid={isFieldValid('phone')}
              keyboardType="phone-pad"
            />

            <FormInput
              iconName="lock"
              placeholder="Password"
              value={values.password}
              onChangeText={(text) => setFieldValue('password', text)}
              onBlur={() => handleBlur('password')}
              error={errors.password}
              isValid={isFieldValid('password')}
              secureTextEntry={!showPassword}
              showPasswordToggle
              passwordVisible={showPassword}
              onTogglePassword={() => setShowPassword((v) => !v)}
              autoCapitalize="none"
            />

            {/* Live Password Strength & Rules Hook Feedback */}
            {values.password.length > 0 ? (
              <View style={styles.strengthWrap}>
                <View style={styles.strengthHeader}>
                  <Text style={styles.strengthLabel}>Password Strength</Text>
                  <Text
                    style={[
                      styles.strengthValue,
                      { color: passwordStrength.color },
                    ]}
                  >
                    {passwordStrength.label}
                  </Text>
                </View>
                <View style={styles.strengthBarTrack}>
                  {[1, 2, 3, 4, 5].map((step) => (
                    <View
                      key={step}
                      style={[
                        styles.strengthSegment,
                        step <= passwordStrength.score && {
                          backgroundColor: passwordStrength.color,
                        },
                      ]}
                    />
                  ))}
                </View>
                <View style={styles.rulesRow}>
                  <PasswordRuleChip met={passwordChecks.minLength} label="8+ chars" />
                  <PasswordRuleChip met={passwordChecks.hasUpper} label="A-Z" />
                  <PasswordRuleChip met={passwordChecks.hasLower} label="a-z" />
                  <PasswordRuleChip met={passwordChecks.hasNumber} label="0-9" />
                  <PasswordRuleChip met={passwordChecks.hasSpecial} label="@#$" />
                </View>
              </View>
            ) : null}

            {/* Confirm Password */}
            <FormInput
              iconName="lock"
              placeholder="Confirm Password"
              value={values.confirmPassword}
              onChangeText={(text) => setFieldValue('confirmPassword', text)}
              onBlur={() => handleBlur('confirmPassword')}
              error={errors.confirmPassword}
              isValid={isFieldValid('confirmPassword')}
              secureTextEntry={!showConfirm}
              showPasswordToggle
              passwordVisible={showConfirm}
              onTogglePassword={() => setShowConfirm((v) => !v)}
              autoCapitalize="none"
            />

            {/* Terms & Privacy Checkbox */}
            <TouchableOpacity
              style={styles.termsRow}
              activeOpacity={0.75}
              onPress={toggleAgreed}
            >
              <View
                style={[
                  styles.checkbox,
                  agreed && styles.checkboxChecked,
                  errors.agreed && styles.checkboxError,
                ]}
              >
                {agreed && (
                  <Ionicons name="checkmark" size={12} color="#0A1020" />
                )}
              </View>
              <Text style={styles.termsText}>
                I agree to{' '}
                <Text style={styles.termsLink}>Terms &amp; Privacy Policy</Text>
              </Text>
            </TouchableOpacity>
            {errors.agreed ? (
              <Text style={styles.fieldErrorText}>{errors.agreed}</Text>
            ) : null}

            {/* GET STARTED Primary Gradient CTA */}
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
                <Text style={styles.primaryCtaText}>GET STARTED</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Secondary REGISTER Link matching mockup */}
            <TouchableOpacity
              style={styles.registerTextBtn}
              onPress={handleSubmit}
            >
              <Text style={styles.registerTextLink}>REGISTER</Text>
            </TouchableOpacity>

            <View style={styles.bottomDivider} />

            {/* Already have an account? Sign In */}
            <View style={styles.footerRow}>
              <Text style={styles.footerPrompt}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.footerLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Cross-platform Registration Confirmation Modal */}
        <Modal
          visible={Boolean(createdAccount)}
          transparent
          animationType="fade"
          onRequestClose={() => setCreatedAccount(null)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.modalIconWrap}>
                <Ionicons
                  name="checkmark-circle"
                  size={48}
                  color={COLORS.successText}
                />
              </View>
              <Text style={styles.modalTitle}>Account Created!</Text>
              <Text style={styles.modalBody}>
                Welcome to ElectroZone, {createdAccount?.name}! Your account (
                {createdAccount?.email}) is verified and saved.
              </Text>
              <View style={styles.modalBtnRow}>
                <TouchableOpacity
                  style={styles.modalSecondaryBtn}
                  onPress={() => {
                    setCreatedAccount(null);
                    navigation.replace('Login');
                  }}
                >
                  <Text style={styles.modalSecondaryText}>Sign In</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalPrimaryWrap, SHADOWS.cyanGlow]}
                  onPress={() => {
                    setCreatedAccount(null);
                    navigation.replace('MainTabs');
                  }}
                >
                  <LinearGradient
                    colors={GRADIENTS.primaryButton}
                    start={{ x: 0, y: 0.5 }}
                    end={{ x: 1, y: 0.5 }}
                    style={styles.modalPrimaryBtn}
                  >
                    <Text style={styles.modalPrimaryText}>Start Shopping</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F1D3A',
  },
  flex: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarTitle: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  topBarSpacer: {
    width: 34,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 22,
    paddingBottom: 30,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 22,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceInput,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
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
    fontSize: 14.5,
  },
  fieldErrorText: {
    color: '#FDA4AF',
    fontSize: 11.5,
    marginLeft: 4,
    marginBottom: 10,
  },
  strengthWrap: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    gap: 8,
  },
  strengthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  strengthLabel: {
    color: COLORS.textSecondary,
    fontSize: 11.5,
  },
  strengthValue: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  strengthBarTrack: {
    flexDirection: 'row',
    gap: 5,
  },
  strengthSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.borderSubtle,
  },
  rulesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  ruleChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
    backgroundColor: COLORS.bgSecondary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  ruleChipMet: {
    borderColor: 'rgba(74, 222, 128, 0.45)',
    backgroundColor: 'rgba(34, 197, 94, 0.12)',
  },
  ruleText: {
    color: COLORS.textMuted,
    fontSize: 10.5,
    fontWeight: '600',
  },
  ruleTextMet: {
    color: COLORS.successText,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
    marginBottom: 12,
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
  checkboxError: {
    borderColor: COLORS.danger,
  },
  termsText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  termsLink: {
    color: COLORS.cyanBright,
    fontWeight: '600',
  },
  primaryCtaWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 8,
    marginBottom: 14,
  },
  primaryCta: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryCtaText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '800',
    letterSpacing: 1,
  },
  registerTextBtn: {
    alignItems: 'center',
    paddingVertical: 6,
    marginBottom: 18,
  },
  registerTextLink: {
    color: COLORS.cyanBright,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
  },
  bottomDivider: {
    height: 1,
    backgroundColor: COLORS.borderSubtle,
    marginBottom: 16,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerPrompt: {
    color: COLORS.textSecondary,
    fontSize: 13.5,
  },
  footerLink: {
    color: COLORS.cyanBright,
    fontSize: 13.5,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(4, 8, 20, 0.82)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: '#101B33',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 22,
    alignItems: 'center',
    gap: 10,
  },
  modalIconWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: COLORS.successBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '800',
  },
  modalBody: {
    color: COLORS.textSecondary,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 8,
  },
  modalBtnRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  modalSecondaryBtn: {
    flex: 0.8,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalSecondaryText: {
    color: COLORS.text,
    fontSize: 13.5,
    fontWeight: '700',
  },
  modalPrimaryWrap: {
    flex: 1.2,
    borderRadius: 13,
    overflow: 'hidden',
  },
  modalPrimaryBtn: {
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalPrimaryText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
});
