import React from 'react';
import { Pressable, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { colors } from '@/theme/colors';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled,
  loading,
  icon,
  fullWidth,
}: ButtonProps) {
  const bg =
    variant === 'primary'
      ? colors.primary[600]
      : variant === 'secondary'
      ? colors.surfaceAlt
      : variant === 'danger'
      ? colors.error
      : 'transparent';
  const fg =
    variant === 'primary' ? colors.white : variant === 'danger' ? colors.white : colors.textPrimary;
  const border = variant === 'ghost' ? colors.border : 'transparent';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, borderColor: border, opacity: pressed ? 0.85 : 1 },
        fullWidth ? { width: '100%' } : null,
        disabled ? { opacity: 0.5 } : null,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} size="small" />
      ) : (
        <View style={styles.content}>
          {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
          <Text style={[styles.label, { color: fg }]}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 46,
  },
  content: { flexDirection: 'row', alignItems: 'center' },
  iconWrap: { marginRight: 8 },
  label: { fontSize: 15, fontWeight: '700' },
});
