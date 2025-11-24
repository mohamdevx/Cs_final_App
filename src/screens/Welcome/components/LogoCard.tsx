import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { colors, spacing, radius, shadows } from '../../../theme';

const LogoCard: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('../../../assets/welcome_logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  card: {
    width: 200,
    height: 200,
    backgroundColor: colors.background.card,
    borderRadius: radius['4xl'],
    padding: spacing.base,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border.medium,
    ...shadows.lg,
  },
  logo: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
});

export default React.memo(LogoCard);
