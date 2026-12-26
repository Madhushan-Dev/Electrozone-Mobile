/**
 * FormInput — Reusable validated text input component.
 * Demonstrates: Component reusability, conditional rendering (valid checkmark /
 * error message / password visibility toggle), and StyleSheet styling.
 */
import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

export default function FormInput({
  iconName,
  placeholder,
  value,
  onChangeText,
  onBlur,
  error,
  isValid,
  secureTextEntry = false,
  showPasswordToggle = false,
  passwordVisible = false,
  onTogglePassword,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  autoCorrect = true,
  height = 50,
}) {
  const iconColor = error
    ? COLORS.danger
    : isValid
    ? COLORS.successText
    : COLORS.textSecondary;

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.inputBox,
          { height },
          error && styles.inputBoxError,
          isValid && styles.inputBoxValid,
        ]}
      >
        <Feather
          name={iconName}
          size={18}
          color={iconColor}
          style={styles.inputIcon}
        />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textMuted}
          value={value}
          onChangeText={onChangeText}
          onBlur={onBlur}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
        />

        {/* Conditional rendering: password eye toggle OR valid green checkmark */}
        {showPasswordToggle ? (
          <TouchableOpacity onPress={onTogglePassword} hitSlop={10}>
            <Feather
              name={passwordVisible ? 'eye' : 'eye-off'}
              size={18}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
        ) : isValid ? (
          <Ionicons
            name="checkmark-circle"
            size={18}
            color={COLORS.successText}
          />
        ) : null}
      </View>

      {/* Conditional rendering: inline validation error message */}
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceInput,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  inputBoxError: {
    borderColor: COLORS.danger,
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
  errorText: {
    color: '#FDA4AF',
    fontSize: 11.5,
    marginLeft: 4,
    marginTop: 4,
  },
});
