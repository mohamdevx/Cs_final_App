import React from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { colors, spacing } from '../../theme';
import { ButtonPrimary, ButtonSecondary } from '../../components';
import {
  BackgroundCircles,
  LogoCard,
  TitleSection,
  DepartmentCard,
} from './components';

interface WelcomeScreenProps {
  navigation?: any;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation?.navigate('SignUp');
  };

  const handleSignIn = () => {
    navigation?.navigate('SignIn');
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary.dark} />
      <LinearGradient
        colors={[colors.primary.dark, colors.primary.main, colors.primary.light]}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <SafeAreaView style={styles.safeArea}>
          <BackgroundCircles />
          
          <View style={styles.content}>
            <LogoCard />
            <TitleSection />
            <DepartmentCard />
            
            <View style={styles.ctaSection}>
              <ButtonPrimary label="Get Started" onPress={handleGetStarted} />
              <ButtonSecondary label="Sign In" onPress={handleSignIn} />
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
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
  ctaSection: {
    marginTop: 'auto',
  },
});

export default React.memo(WelcomeScreen);
