/**
 * BookDetailScreen.js
 */

import React, { useContext, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Import components
import Button from '../components/Button';
import LoadingIndicator from '../components/LoadingIndicator';

// Import contexts
import BookContext from '../contexts/BookContext';

// Import constants
import colors from '../constants/colors';
import dimensions from '../constants/dimensions';
import strings from '../constants/strings';
import globalStyles from '../styles/globalStyles';

const BookDetailScreen = ({ route, navigation }) => {
  const { bookId } = route.params;
  const { getBook, removeBook } = useContext(BookContext);
  const [loading, setLoading] = useState(false);
  
  const book = getBook(bookId);
  
  if (!book) {
    return (
      <View style={globalStyles.screenContainer}>
        <Text style={globalStyles.text}>Book not found</Text>
      </View>
    );
  }
  
  const { title, author, coverImage, pageCount, progress, lastRead, addedAt } = book;
  
  // Default cover if none provided
  const coverSource = coverImage 
    ? { uri: coverImage } 
    : require('../assets/images/default-cover.png');
  
  // Format dates
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };
  
  // Handle continue reading
  const handleContinueReading = () => {
    navigation.navigate('Reading', { bookId });
  };
  
  // Handle delete book
  const handleDeleteBook = () => {
    Alert.alert(
      'Delete Book',
      'Are you sure you want to delete this book? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            await removeBook(bookId);
            setLoading(false);
            navigation.goBack();
          },
        },
      ],
    );
  };
  
  if (loading) {
    return <LoadingIndicator fullScreen />;
  }
  
  return (
    <ScrollView style={globalStyles.screenContainer}>
      <View style={styles.header}>
        <Image source={coverSource} style={styles.cover} />
        <View style={styles.headerInfo}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.author}>{author}</Text>
          
          {progress > 0 && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressText}>{progress}% completed</Text>
            </View>
          )}
          
          <Button 
            title={strings.buttons.continue} 
            onPress={handleContinueReading}
            style={styles.continueButton}
          />
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Book Info</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Pages:</Text>
          <Text style={styles.infoValue}>{pageCount}</Text>
        </View>
        {lastRead && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Last read:</Text>
            <Text style={styles.infoValue}>{formatDate(lastRead)}</Text>
          </View>
        )}
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Added on:</Text>
          <Text style={styles.infoValue}>{formatDate(addedAt)}</Text>
        </View>
      </View>
      
      <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteBook}>
        <Ionicons name="trash-outline" size={20} color={colors.error} />
        <Text style={styles.deleteButtonText}>Delete Book</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    marginBottom: dimensions.margin.large,
  },
  cover: {
    width: 120,
    height: 180,
    borderRadius: dimensions.borderRadius.medium,
  },
  headerInfo: {
    flex: 1,
    marginLeft: dimensions.margin.medium,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: dimensions.fontSize.large,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: dimensions.margin.small,
  },
  author: {
    fontSize: dimensions.fontSize.medium,
    color: colors.textSecondary,
    marginBottom: dimensions.margin.medium,
  },
  progressContainer: {
    marginBottom: dimensions.margin.medium,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    marginBottom: dimensions.margin.small / 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: dimensions.fontSize.small,
    color: colors.textSecondary,
  },
  continueButton: {
    marginTop: dimensions.margin.small,
  },
  section: {
    ...globalStyles.card,
  },
  sectionTitle: {
    fontSize: dimensions.fontSize.medium,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: dimensions.margin.medium,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: dimensions.margin.small,
  },
  infoLabel: {
    fontSize: dimensions.fontSize.medium,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: dimensions.fontSize.medium,
    color: colors.text,
    fontWeight: '500',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: dimensions.padding.medium,
    marginVertical: dimensions.margin.large,
  },
  deleteButtonText: {
    color: colors.error,
    marginLeft: dimensions.margin.small,
    fontSize: dimensions.fontSize.medium,
    fontWeight: '500',
  },
});

export default BookDetailScreen;