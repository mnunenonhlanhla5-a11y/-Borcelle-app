import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import COLORS from '../theme/COLORS.JS';

const PrimaryButton = ({ title, onPress, secondary, small }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        secondary ? styles.secondaryButton : styles.primaryButton,
        small && styles.smallButton,
      ]}
      onPress={onPress}
    >
      <Text style={[styles.text, secondary ? styles.secondaryText : styles.primaryText]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  smallButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  primaryText: {
    color: COLORS.onPrimary,
    fontWeight: '700',
  },
  secondaryText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});

export default PrimaryButton;
