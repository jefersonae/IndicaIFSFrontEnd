import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { ActivityIndicator, Pressable, StyleSheet, Text, TextStyle, ViewStyle } from 'react-native'

interface AccessibleButtonProps {
  title: string
  onPress: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  icon?: keyof typeof Ionicons.glyphMap
  iconPosition?: 'left' | 'right'
  disabled?: boolean
  loading?: boolean
  accessibilityLabel?: string
  accessibilityHint?: string
  style?: ViewStyle
  textStyle?: TextStyle
  fullWidth?: boolean
  size?: 'small' | 'medium' | 'large'
}

export const AccessibleButton: React.FC<AccessibleButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  icon,
  iconPosition = 'left',
  disabled = false,
  loading = false,
  accessibilityLabel,
  accessibilityHint,
  style,
  textStyle,
  fullWidth = false,
  size = 'medium',
}) => {
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 50,
      gap: 8,
    }

    // Size styles
    const sizeStyles: Record<string, ViewStyle> = {
      small: { paddingVertical: 8, paddingHorizontal: 12 },
      medium: { paddingVertical: 14, paddingHorizontal: 16 },
      large: { paddingVertical: 18, paddingHorizontal: 20 },
    }

    // Variant styles
    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: disabled ? '#ccc' : '#0B9768',
      },
      secondary: {
        backgroundColor: disabled ? '#f0f0f0' : '#fff',
        borderWidth: 2,
        borderColor: disabled ? '#ccc' : '#0B9768',
      },
      ghost: {
        backgroundColor: 'transparent',
      },
    }

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...(fullWidth && { width: '100%' }),
      ...(disabled && { opacity: 0.6 }),
    }
  }

  const getTextStyle = (): TextStyle => {
    const sizeStyles: Record<string, TextStyle> = {
      small: { fontSize: 14 },
      medium: { fontSize: 18 },
      large: { fontSize: 20 },
    }

    const variantStyles: Record<string, TextStyle> = {
      primary: { color: '#fff' },
      secondary: { color: disabled ? '#999' : '#0B9768' },
      ghost: { color: disabled ? '#999' : '#121212', textDecorationLine: 'underline' },
    }

    return {
      fontWeight: '700',
      ...sizeStyles[size],
      ...variantStyles[variant],
    }
  }

  const iconSize = size === 'small' ? 18 : size === 'medium' ? 22 : 26
  const iconColor = variant === 'primary' ? '#fff' : disabled ? '#999' : '#0B9768'

  return (
    <Pressable
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: disabled || loading }}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} size="small" />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <Ionicons name={icon} size={iconSize} color={iconColor} />
          )}
          <Text style={[getTextStyle(), textStyle]}>{title}</Text>
          {icon && iconPosition === 'right' && (
            <Ionicons name={icon} size={iconSize} color={iconColor} />
          )}
        </>
      )}
    </Pressable>
  )
}

const styles = StyleSheet.create({})
