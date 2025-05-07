/**
 * BookItem.js
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import colors from '../constants/colors';
import dimensions from '../constants/dimensions';
import globalStyles from '../styles/globalStyles';

const BookItem = ({ book, onPress }) => {
  const { title, author, coverImage, progress, lastRead } = book;
  
  // Default cover if none provided
  const coverSource = coverImage 
    ? { uri: coverImage } 
    : require('../assets/images/default-cover.png');

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress(book)}
      activeOpacity={0.7}
    >
      <Image source={coverSource} style={styles.cover} />
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>{title}</Text>
        <Text style={styles.author} numberOfLines={1}>{author}</Text>
        
        {progress > 0 && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>{progress}%</Text>
          </View>
        )}
        
        {lastRead && (
          <Text style={styles.lastRead}>
            Last read: {new Date(lastRead).toLocaleDateString()}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.card,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  cover: {
    width: 80,
    height: 120,
    borderRadius: dimensions.borderRadius.small,
  },
  infoContainer: {
    flex: 1,
    marginLeft: dimensions.margin.medium,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: dimensions.fontSize.medium,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: dimensions.margin.small / 2,
  },
  author: {
    fontSize: dimensions.fontSize.small,
    color: colors.textSecondary,
    marginBottom: dimensions.margin.medium,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: dimensions.margin.small,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginRight: dimensions.margin.small,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: dimensions.fontSize.small,
    color: colors.textSecondary,
    width: 40,
    textAlign: 'right',
  },
  lastRead: {
    fontSize: dimensions.fontSize.small,
    color: colors.textSecondary,
  },
});

export default BookItem;

