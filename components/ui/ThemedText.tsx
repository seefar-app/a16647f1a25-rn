import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'muted' | 'error' | 'success';
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

const sizeMap = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
};

const weightMap = {
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export function ThemedText({
  style,
  variant = 'default',
  size = 'base',
  weight = 'normal',
  ...props
}: ThemedTextProps) {
  const theme = useTheme();

  const textColors = {
    default: theme.text,
    secondary: theme.textSecondary,
    muted: theme.textMuted,
    error: theme.error,
    success: theme.success,
  };

  return (
    <Text
      style={[
        {
          color: textColors[variant],
          fontSize: sizeMap[size],
          fontWeight: weightMap[weight],
        },
        style,
      ]}
      {...props}
    />
  );
}