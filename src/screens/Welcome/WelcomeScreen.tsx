import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useColorScheme,
  Animated,
  useWindowDimensions,
  StatusBar,
} from 'react-native';
import { BlurView } from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING } from '../../constants';

// Local components
import WelcomeHeader from './components/WelcomeHeader';
import WelcomeContent from './components/WelcomeContent';

interface WelcomeScreenProps {
  navigation: any;
}

/**
 * WelcomeScreen - Professional Modular Architecture
 *
 * Features:
 * - Screen-specific components in local components/ folder
 * - Global design system components imported from main components/
 * - Clean separation of concerns
 * - Easy to maintain and test
 */
const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const { width: screenWidth } = useWindowDimensions();

  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleGetStarted = () => {
    navigation.navigate('SignUp');
  };

  const handleSignIn = () => {
    navigation.navigate('SignIn'); // Changed to SignIn to match file structure
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      {/* Premium Glassy Background */}
      <View style={StyleSheet.absoluteFill}>
        <BlurView
          style={styles.absolute}
          blurType={isDarkMode ? 'dark' : 'light'}
          blurAmount={isDarkMode ? 20 : 15}
          reducedTransparencyFallbackColor="white"
        />
        <LinearGradient
          colors={
            isDarkMode
              ? ['rgba(26, 71, 42, 0.95)', 'rgba(42, 98, 61, 0.9)', 'rgba(26, 71, 42, 0.85)']
              : ['rgba(26, 71, 42, 0.8)', 'rgba(42, 98, 61, 0.7)', 'rgba(26, 71, 42, 0.6)']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </View>

      {/* Tech Decorative Elements */}
      <View style={styles.decorativeContainer}>
        <View style={[styles.decorativeCircle, styles.circle1]} />
        <View style={[styles.decorativeCircle, styles.circle2]} />
        <View style={[styles.decorativeCircle, styles.circle3]} />

        {/* Tech Code Pattern */}
        <View style={styles.codePattern}>
          <Text style={styles.codeText}>{'<div class="tech">'}</Text>
          <Text style={styles.codeText}>{' <ai>Machine Learning</ai>'}</Text>
          <Text style={styles.codeText}>{' <se>Software Engineering</se>'}</Text>
          <Text style={styles.codeText}>{' <it>Information Technology</it>'}</Text>
          <Text style={styles.codeText}>{'</div>'}</Text>
        </View>

        {/* Tech Grid Pattern */}
        <View style={styles.techGrid}>
          <View style={styles.gridLine} />
          <View style={[styles.gridLine, styles.gridLineVertical]} />
        </View>
      </View>

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}
        >
          <WelcomeHeader
            fadeAnim={fadeAnim}
            slideAnim={slideAnim}
            isDarkMode={isDarkMode}
            screenWidth={screenWidth}
          />
          <WelcomeContent
            fadeAnim={fadeAnim}
            slideAnim={slideAnim}
            isDarkMode={isDarkMode}
            screenWidth={screenWidth}
            onGetStarted={handleGetStarted}
            onSignIn={handleSignIn}
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: SPACING.xxl,
    minHeight: '100%',
    justifyContent: 'center',
  },
  decorativeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  decorativeCircle: {
    position: 'absolute',
    borderRadius: 1000,
    opacity: 0.1,
  },
  circle1: {
    width: 200,
    height: 200,
    backgroundColor: COLORS.primary,
    top: -50,
    right: -50,
  },
  circle2: {
    width: 150,
    height: 150,
    backgroundColor: COLORS.secondary,
    bottom: 100,
    left: -30,
  },
  circle3: {
    width: 100,
    height: 100,
    backgroundColor: COLORS.primary,
    top: '50%',
    right: 20,
  },
  codePattern: {
    position: 'absolute',
    top: '15%',
    right: 30,
    opacity: 0.08,
    transform: [{ rotate: '12deg' }],
  },
  codeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontFamily: 'monospace',
    lineHeight: 12,
    marginBottom: 1,
    fontWeight: '300',
  },
  techGrid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.03,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    width: '100%',
    height: 0.5,
    top: '20%',
  },
  gridLineVertical: {
    width: 0.5,
    height: '100%',
    left: '20%',
    top: 0,
  },
});

export default WelcomeScreen;
