import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, View, ViewStyle } from 'react-native'

interface AccessibleCardProps {
  title: string
  description?: string
  icon?: keyof typeof Ionicons.glyphMap
  iconColor?: string
  iconBackgroundColor?: string
  children?: React.ReactNode
  style?: ViewStyle
  accessibilityLabel?: string
  accessibilityHint?: string
}

export const AccessibleCard: React.FC<AccessibleCardProps> = ({
  title,
  description,
  icon,
  iconColor = '#0B9768',
  iconBackgroundColor = '#f0fff9',
  children,
  style,
  accessibilityLabel,
  accessibilityHint,
}) => {
  return (
    <View
      style={[styles.card, style]}
      accessible={true}
      accessibilityLabel={accessibilityLabel || title}
      accessibilityHint={accessibilityHint}
    >
      {icon && (
        <View style={[styles.iconContainer, { backgroundColor: iconBackgroundColor }]}>
          <Ionicons name={icon} size={32} color={iconColor} />
        </View>
      )}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {description && <Text style={styles.description}>{description}</Text>}
        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
})
