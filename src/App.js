/**
 * App.js
 */

import React from 'react';
import { StatusBar, SafeAreaView } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './navigation/AppNavigator';
import { BookProvider } from './contexts/BookContext';
import colors from './constants/colors';

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      <BookProvider>
        <AppNavigator />
      </BookProvider>
    </GestureHandlerRootView>
  );
};

export default App;

