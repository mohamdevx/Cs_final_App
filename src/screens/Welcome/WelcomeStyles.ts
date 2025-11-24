import { StyleSheet, Dimensions } from 'react-native';
import { colors, typography, spacing, radius, shadows } from '../../theme';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  safeArea: {
    flex: 1,
  },
  
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['3xl'],
    paddingBottom: spacing['2xl'],
  },
  
  // Background Elements
  backgroundCircle1: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    top: -width * 0.4,
    right: -width * 0.3,
  },
  
  backgroundCircle2: {
    position: 'absolute',
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    bottom: -width * 0.2,
    left: -width * 0.3,
  },
  
  // Logo Section
  logoContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  
  logoCard: {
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
  },
  
  // Title Section
  titleSection: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  
  universityTitle: {
    ...typography.headingMedium,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.base,
  },
  
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.glass,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  
  locationIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  
  locationText: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 22,
    color: colors.text.primary,
    letterSpacing: typography.letterSpacing.widest,
  },
  
  // Department Section
  departmentSection: {
    marginBottom: spacing['4xl'],
  },
  
  departmentCard: {
    backgroundColor: colors.background.overlay,
    borderRadius: radius['2xl'],
    padding: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border.light,
    ...shadows.md,
  },
  
  departmentIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: colors.background.glass,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.base,
  },
  
  departmentIcon: {
    fontSize: 20,
    color: colors.text.primary,
    fontFamily: typography.fontFamily.semiBold,
  },
  
  departmentText: {
    ...typography.bodyRegular,
    fontFamily: typography.fontFamily.semiBold,
    fontSize: typography.fontSize.lg,
    color: colors.text.primary,
    flex: 1,
  },
  
  // CTA Section
  ctaSection: {
    marginTop: 'auto',
  },
  
  primaryButton: {
    marginBottom: spacing.lg,
    borderRadius: radius['3xl'],
    overflow: 'hidden',
    ...shadows.xl,
  },
  
  primaryButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing['2xl'],
  },
  
  primaryButtonText: {
    ...typography.buttonText,
    color: colors.text.dark,
    marginRight: spacing.md,
  },
  
  primaryButtonArrow: {
    fontSize: 24,
    color: colors.text.dark,
    fontFamily: typography.fontFamily.semiBold,
  },
  
  secondaryButton: {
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
  
  secondaryIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  
  secondaryButtonText: {
    ...typography.labelLight,
    color: colors.text.secondary,
  },
  
  signInText: {
    fontFamily: typography.fontFamily.semiBold,
    color: colors.text.primary,
  },
});

export default styles;
