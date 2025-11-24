import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { colors, typography, spacing, radius } from '../../../theme';

const TitleSection: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        University of Agriculture{'\n'}Faisalabad
      </Text>
      
      <View style={styles.badge}>
        <Icon name="map-pin" size={16} color={colors.text.primary} />
        <Text style={styles.badgeText}>PARS</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  title: {
    ...typography.headingMedium,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.base,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.glass,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.light,
    gap: 6,
  },
  badgeText: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 22,
    color: colors.text.primary,
    letterSpacing: typography.letterSpacing.widest,
  },
});

export default React.memo(TitleSection);
