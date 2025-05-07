/**
 * MainStack.js
 */

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Import screens
import HomeScreen from '../../screens/HomeScreen';
import ReadingScreen from '../../screens/ReadingScreen';
import BookDetailScreen from '../../screens/BookDetailScreen';

// Import constants
import colors from '../../constants/colors';

const Stack = createStackNavigator();

const MainStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: colors.surface,
        elevation: 0,
        shadowOpacity: 0,
      },
      headerTintColor: colors.text,
    }}
  >
    <Stack.Screen name="Library" component={HomeScreen} />
    <Stack.Screen 
      name="BookDetail" 
      component={BookDetailScreen} 
      options={({ route }) => ({ title: route.params?.title || 'Book Details' })} 
    />
    <Stack.Screen 
      name="Reading" 
      component={ReadingScreen} 
      options={{ headerShown: false }} 
    />
  </Stack.Navigator>
);

export default MainStack;

