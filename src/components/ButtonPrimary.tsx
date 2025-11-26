import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { COLORS, SPACING, RADIUS, FONTS, SIZES } from '../constants';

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
      activeOpacity={0.92} 
      onPress={onPress}
    >
      <Text style={styles.text}>{label}</Text>
      <View style={styles.iconPill}>
        <Icon name={icon} size={18} color={COLORS.textInverse} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
    borderRadius: RADIUS.xxxl,
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xxl,
    borderWidth: 1,
    borderColor: 'rgba(26, 71, 42, 0.12)',
    shadowColor: 'rgba(9, 32, 20, 0.35)',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  text: {
    fontSize: SIZES.medium,
    fontFamily: FONTS.semiBold,
    color: COLORS.primary,
    fontWeight: '600',
  },
  iconPill: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default React.memo(ButtonPrimary);
