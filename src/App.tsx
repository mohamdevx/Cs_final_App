/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import WelcomeScreen from './screens/Welcome';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <WelcomeScreen navigation={null} />
    </SafeAreaProvider>
  );
}

export default App;
