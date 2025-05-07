/**
 * SettingsScreen.js
 */

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Switch, 
  TouchableOpacity, 
  ScrollView,
  Alert
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Import components
import Button from '../components/Button';

// Import constants
import colors from '../constants/colors';
import dimensions from '../constants/dimensions';
import strings from '../constants/strings';
import globalStyles from '../styles/globalStyles';

const SettingsScreen = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  
  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // In a real app, you would apply the theme change here
  };
  
  // Toggle notifications
  const toggleNotifications = () => {
    setNotifications(!notifications);
    // In a real app, you would update notification settings here
  };
  
  // Handle clear data
  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to clear all app data? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            // In a real app, you would clear all data here
            Alert.alert('Success', 'All data has been cleared');
          },
        },
      ],
    );
  };
  
  // Render a setting item with a switch
  const renderSwitchSetting = (icon, title, value, onValueChange) => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <Ionicons name={icon} size={24} color={colors.primary} style={styles.settingIcon} />
        <Text style={styles.settingTitle}>{title}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.primary + '80' }}
        thumbColor={value ? colors.primary : colors.border}
      />
    </View>
  );
  
  // Render a setting item with a button
  const renderButtonSetting = (icon, title, onPress) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingInfo}>
        <Ionicons name={icon} size={24} color={colors.primary} style={styles.settingIcon} />
        <Text style={styles.settingTitle}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={24} color={colors.text} style={styles.settingArrow} />
    </TouchableOpacity>
  );
  
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Settings</Text>
      {renderSwitchSetting('moon', 'Dark Mode', darkMode, toggleDarkMode)}
      {renderSwitchSetting('notifications', 'Notifications', notifications, toggleNotifications)}
      {renderButtonSetting('lock', 'Privacy Policy', () => Alert.alert('Privacy Policy', 'This is the privacy policy'))}
      {renderButtonSetting('help-circle', 'Help & Support', () => Alert.alert('Help & Support', 'This is the help & support section'))}
      {renderButtonSetting('trash', 'Clear All Data', handleClearData)}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: dimensions.screenPadding,
    backgroundColor: colors.background,
  },
  title: {
    ...globalStyles.title,
    marginBottom: dimensions.screenPadding,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: dimensions.screenPadding / 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    marginRight: dimensions.screenPadding / 2,
  },
  settingTitle: {
    ...globalStyles.text,
    color: colors.text,
  },
  settingArrow: {
    marginLeft: dimensions.screenPadding / 2,
  },
});

export default SettingsScreen;

