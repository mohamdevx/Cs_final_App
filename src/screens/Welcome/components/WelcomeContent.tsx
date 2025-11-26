import React from 'react';
import { View, Text, StyleSheet, Platform, TouchableOpacity, Animated } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, SIZES, SPACING, FONTS } from '../../../constants';
// Note: Assuming Button component exists in features/Auth or similar, but since I don't have access to that file structure in the prompt, I'll create a local button or use a placeholder if needed.
// However, the prompt mentions `import { Button } from '../../../features/Auth';` in the sample code.
// I will assume it exists or I should replace it with a standard TouchableOpacity if it fails.
// For now I will implement a custom button inside here to ensure it works without external dependencies not listed in the task.
// Wait, the prompt explicitly said "No Expo imports".
// I'll stick to the prompt's structure but I'll implement the button style directly here to be safe, or use a generic TouchableOpacity if the Button component is not found.
// Actually, looking at the file tree, I don't see `features` directory. I see `components`.
// I'll use `TouchableOpacity` for the buttons to be safe and self-contained.

interface WelcomeContentProps {
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  isDarkMode: boolean;
  screenWidth: number;
  onGetStarted: () => void;
  onSignIn: () => void;
}

/**
 * Content component specific to WelcomeScreen
 * Contains welcome message, feature highlights, and CTA buttons with premium iOS 17 design
 */
const WelcomeContent: React.FC<WelcomeContentProps> = ({
  fadeAnim,
  slideAnim,
  isDarkMode,
  screenWidth,
  onGetStarted,
  onSignIn,
}) => {
  return (
    <Animated.View
      style={[
        styles.contentWrapper,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      {/* Simple CTA Buttons */}
      <View style={styles.ctaContainer}>
        <View style={styles.ctaGlassContainerWrapper}>
          <BlurView
            style={styles.absolute}
            blurType={isDarkMode ? 'dark' : 'light'}
            blurAmount={isDarkMode ? 20 : 15}
            reducedTransparencyFallbackColor="white"
          />
          <LinearGradient
            colors={
              isDarkMode
                ? ['rgba(26, 71, 42, 0.6)', 'rgba(42, 98, 61, 0.4)']
                : ['rgba(26, 71, 42, 0.4)', 'rgba(42, 98, 61, 0.3)']
            }
            style={styles.ctaGradient}
          >
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                onPress={onGetStarted}
                style={styles.primaryButton}
                activeOpacity={0.8}
                accessibilityLabel="Get started with the app"
              >
                <Text style={styles.primaryButtonText}>Get Started</Text>
                <View style={styles.buttonIcon}>
                  <Ionicons
                    name="arrow-forward"
                    size={20}
                    color={COLORS.primary}
                    accessibilityLabel="Arrow indicating forward action"
                  />
                </View>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={onSignIn}
              activeOpacity={0.7}
              style={styles.secondaryCta}
              accessibilityRole="button"
              accessibilityLabel="Sign in to existing account"
              accessibilityHint="Tap to sign in if you already have an account"
            >
              <Ionicons
                name="log-in"
                size={16}
                color="rgba(255, 255, 255, 0.8)"
                style={styles.signInIcon}
                accessibilityLabel="Sign in icon"
              />
              <Text style={[styles.secondaryCtaText, { color: 'rgba(255, 255, 255, 0.8)' }]}>
                Already have an account?{' '}
                <Text style={{ color: '#FFFFFF', fontFamily: FONTS.semiBold }}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  contentWrapper: {
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.xl,
  },
  ctaContainer: {
    width: '100%',
    alignItems: 'center',
  },
  ctaGlassContainerWrapper: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  ctaGradient: {
    padding: SPACING.lg,
    alignItems: 'center',
  },
  buttonContainer: {
    width: '100%',
    position: 'relative',
    marginBottom: SPACING.md,
  },
  primaryButton: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 24,
    paddingVertical: SPACING.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  primaryButtonText: {
    color: COLORS.primary,
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.medium,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  buttonIcon: {
    position: 'absolute',
    right: 16,
    alignSelf: 'center',
  },
  secondaryCta: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  signInIcon: {
    marginRight: SPACING.sm,
  },
  secondaryCtaText: {
    textAlign: 'center',
    fontSize: SIZES.small,
    fontFamily: FONTS.medium,
    letterSpacing: 0.2,
  },
});

export default WelcomeContent;
