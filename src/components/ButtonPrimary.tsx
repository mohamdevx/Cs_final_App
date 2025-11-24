import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import { colors, typography, spacing, radius, shadows } from '../theme';

interface ButtonPrimaryProps {
  label: string;
  onPress: () => void;
  icon?: string;
}

const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({ 
  label, 
  onPress, 
  icon = 'arrow-right' 
}) => {
  return (
    <TouchableOpacity 
      style={styles.button} 
      activeOpacity={0.9} 
      onPress={onPress}
    >
      <LinearGradient
        colors={colors.button.primaryGradient}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.text}>{label}</Text>
        <Icon name={icon} size={20} color={colors.text.dark} />
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    marginBottom: spacing.lg,
    borderRadius: radius['3xl'],
    overflow: 'hidden',
    ...shadows.xl,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing['2xl'],
  },
  text: {
    ...typography.buttonText,
    color: colors.text.dark,
    marginRight: spacing.md,
  },
});

export default React.memo(ButtonPrimary);
