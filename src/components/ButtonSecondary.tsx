import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { COLORS, SPACING, RADIUS, FONTS, SIZES } from '../constants';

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
      activeOpacity={0.82}
      onPress={onPress}
    >
      <View style={styles.iconBadge}>
        <Icon name={icon} size={16} color={COLORS.textInverse} />
      </View>
      <Text style={styles.text}>
        Already have an account?{' '}
        <Text style={styles.boldText}>{label}</Text>
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.xxl,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    shadowColor: 'rgba(0, 0, 0, 0.35)',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 4,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  text: {
    fontSize: SIZES.small,
    fontFamily: FONTS.medium,
    color: 'rgba(255,255,255,0.85)',
  },
  boldText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.accent,
  },
});

export default React.memo(ButtonSecondary);
