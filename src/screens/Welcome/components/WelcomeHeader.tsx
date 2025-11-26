import React from 'react';
import { View, Text, StyleSheet, Image, Platform, Animated } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, SPACING, SIZES, FONTS } from '../../../constants';

interface WelcomeHeaderProps {
  fadeAnim: Animated.Value;
  slideAnim: Animated.Value;
  isDarkMode: boolean;
  screenWidth: number;
}

/**
 * Header component specific to WelcomeScreen
 * Contains UAF logo and university branding with premium glassmorphism
 */
const WelcomeHeader: React.FC<WelcomeHeaderProps> = ({
  fadeAnim,
  slideAnim,
  isDarkMode,
  screenWidth,
}) => {
  return (
    <Animated.View
      style={[
        styles.contentWrapper,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      {/* Premium Glassmorphism Container */}
      <View style={styles.glassContainerWrapper}>
        <BlurView
          style={styles.absolute}
          blurType={isDarkMode ? 'dark' : 'light'}
          blurAmount={isDarkMode ? 20 : 15}
          reducedTransparencyFallbackColor="white"
        />
        <LinearGradient
          colors={
            isDarkMode
              ? ['rgba(26, 71, 42, 0.6)', 'rgba(42, 98, 61, 0.4)', 'rgba(26, 71, 42, 0.3)']
              : ['rgba(26, 71, 42, 0.4)', 'rgba(42, 98, 61, 0.3)', 'rgba(26, 71, 42, 0.2)']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientOverlay}
        >
          {/* UAF Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoBackground}>
              <Image
                source={require('../../../assets/welcome_logo.png')}
                style={styles.logo}
                resizeMode="contain"
                accessible={true}
                accessibilityLabel="University of Agriculture Faisalabad Logo"
              />
            </View>
          </View>

          {/* UAF PARS Campus Branding */}
          <View style={styles.brandingContainer}>
            <View style={styles.universityRow}>
              <Text
                style={[styles.universityName, { color: '#FFFFFF' }]}
                accessibilityRole="text"
                accessibilityLabel="University of Agriculture Faisalabad"
              >
                University of Agriculture Faisalabad
              </Text>
            </View>

            <View style={styles.campusRow}>
              <Ionicons
                name="location"
                size={18}
                color="#FFFFFF"
                style={styles.campusIcon}
                accessibilityLabel="Campus location icon"
              />
              <Text
                style={[styles.campusName, { color: '#FFFFFF' }]}
                accessibilityRole="text"
                accessibilityLabel="PARS Campus"
              >
                PARS
              </Text>
            </View>

            <View style={styles.departmentBadge}>
              <Ionicons
                name="code-slash"
                size={16}
                color="#FFFFFF"
                style={styles.departmentIcon}
                accessibilityLabel="Computer Science icon"
              />
              <Text
                style={[styles.departmentText, { color: '#FFFFFF' }]}
                accessibilityRole="text"
                accessibilityLabel="Computer Science Department"
              >
                Computer Science Department
              </Text>
            </View>
          </View>
        </LinearGradient>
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
  glassContainerWrapper: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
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
  gradientOverlay: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: SPACING.lg,
    alignItems: 'center',
  },
  logoBackground: {
    backgroundColor: 'rgba(26, 71, 42, 0.7)',
    borderRadius: 20,
    padding: SPACING.md,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  logo: {
    width: 120,
    height: 120,
  },
  brandingContainer: {
    alignItems: 'center',
  },
  universityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  universityName: {
    fontSize: SIZES.medium,
    fontFamily: FONTS.medium,
    textAlign: 'center',
    fontWeight: '500',
    opacity: 0.85,
    letterSpacing: 0.3,
  },
  campusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    marginTop: SPACING.xs,
  },
  campusIcon: {
    marginRight: SPACING.sm,
    alignSelf: 'center',
  },
  campusName: {
    fontSize: SIZES.xxl,
    fontFamily: FONTS.bold,
    textAlign: 'center',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  departmentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: SPACING.xl,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.25)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    alignSelf: 'center',
  },
  departmentIcon: {
    marginRight: SPACING.sm,
    alignSelf: 'center',
  },
  departmentText: {
    fontSize: SIZES.medium,
    fontFamily: FONTS.semiBold,
    textAlign: 'center',
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});

export default WelcomeHeader;
