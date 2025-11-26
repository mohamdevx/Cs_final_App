/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from './screens/Welcome';

function App() {
  // Mock navigation for now since we are just building the screen
  const mockNavigation = {
    navigate: (screen: string) => console.log(`Navigating to ${screen}`),
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <WelcomeScreen navigation={mockNavigation} />
    </SafeAreaProvider>
  );
}

export default App;
