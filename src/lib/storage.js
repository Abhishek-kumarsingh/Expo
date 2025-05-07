/**
 * storage.js
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

class Storage {
  /**
   * Save data to storage
   * @param {string} key - Storage key
   * @param {any} value - Data to store
   */
  async save(key, value) {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
      return true;
    } catch (error) {
      console.error('Error saving data:', error);
      return false;
    }
  }

  /**
   * Load data from storage
   * @param {string} key - Storage key
   * @returns {any} Stored data or null if not found
   */
  async load(key) {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error('Error loading data:', error);
      return null;
    }
  }

  /**
   * Remove data from storage
   * @param {string} key - Storage key
   */
  async remove(key) {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing data:', error);
      return false;
    }
  }

  /**
   * Get all keys in storage
   * @returns {Array} Array of keys
   */
  async getAllKeys() {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }
}

export default new Storage();

