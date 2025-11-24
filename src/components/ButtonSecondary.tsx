import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { colors, typography, spacing, radius } from '../theme';

interface ButtonSecondaryProps {
  label: string;
  onPress: () => void;
  icon?: string;
}

const ButtonSecondary: React.FC<ButtonSecondaryProps> = ({ 
  label, 
  onPress, 
  icon = 'log-in' 
}) => {
  return (
    <TouchableOpacity 
      style={styles.button} 
      activeOpacity={0.7} 
      onPress={onPress}
    >
      <Icon name={icon} size={16} color={colors.text.secondary} style={styles.icon} />
      <Text style={styles.text}>
        Already have an account? <Text style={styles.boldText}>{label}</Text>
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.button.secondary,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  icon: {
    marginRight: spacing.sm,
  },
  text: {
    ...typography.labelLight,
    color: colors.text.secondary,
  },
  boldText: {
    fontFamily: typography.fontFamily.semiBold,
    color: colors.text.primary,
  },
});

export default React.memo(ButtonSecondary);
