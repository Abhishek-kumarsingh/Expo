/**
 * HomeScreen.js
 */

import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TextInput, 
  TouchableOpacity,
  Image 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Import components
import BookItem from '../components/BookItem';
import LoadingIndicator from '../components/LoadingIndicator';
import Button from '../components/Button';

// Import contexts
import BookContext from '../contexts/BookContext';

// Import hooks
import useDailyContent from '../hooks/useDailyContent';

// Import constants
import colors from '../constants/colors';
import dimensions from '../constants/dimensions';
import strings from '../constants/strings';
import globalStyles from '../styles/globalStyles';

const HomeScreen = ({ navigation }) => {
  const { books, loading, refreshBooks } = useContext(BookContext);
  const { dailyContent, loading: dailyLoading } = useDailyContent();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredBooks, setFilteredBooks] = useState([]);

  // Filter books when search query or books change
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredBooks(books);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = books.filter(
        book => 
          book.title.toLowerCase().includes(query) || 
          (book.author && book.author.toLowerCase().includes(query))
      );
      setFilteredBooks(filtered);
    }
  }, [searchQuery, books]);

  // Navigate to book detail screen
  const handleBookPress = (book) => {
    navigation.navigate('BookDetail', { 
      bookId: book.id,
      title: book.title 
    });
  };

  // Navigate to upload screen
  const handleUploadPress = () => {
    navigation.navigate('Upload');
  };

  // Render daily content card
  const renderDailyContent = () => {
    if (dailyLoading) {
      return null;
    }

    if (!dailyContent) {
      return null;
    }

    return (
      <TouchableOpacity 
        style={styles.dailyContentCard}
        onPress={() => navigation.navigate('Reading', { bookId: dailyContent.bookId })}
      >
        <View style={styles.dailyContentHeader}>
          <Text style={styles.dailyContentTitle}>Today's Highlight</Text>
          <Ionicons name="bookmark" size={20} color={colors.primary} />
        </View>
        <Text style={styles.bookTitle}>{dailyContent.bookTitle}</Text>
        <Text style={styles.bookAuthor}>{dailyContent.author}</Text>
        <Text style={styles.contentPreview} numberOfLines={3}>
          {dailyContent.content}
        </Text>
        <Button 
          title="Continue Reading" 
          size="small" 
          onPress={() => navigation.navigate('Reading', { bookId: dailyContent.bookId })}
        />
      </TouchableOpacity>
    );
  };

  // Render empty state
  const renderEmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <Image 
        source={require('../../assets/images/empty-library.png')} 
        style={styles.emptyStateImage}
      />
      <Text style={styles.emptyStateText}>{strings.screens.home.emptyState}</Text>
      <Button 
        title={strings.buttons.upload} 
        onPress={handleUploadPress}
        style={styles.uploadButton}
      />
    </View>
  );

  if (loading) {
    return <LoadingIndicator fullScreen />;
  }

  return (
    <View style={globalStyles.screenContainer}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={strings.screens.home.search}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={colors.textSecondary}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      {renderDailyContent()}

      <FlatList
        data={filteredBooks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookItem book={item} onPress={handleBookPress} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={books.length === 0 && styles.emptyList}
        ListEmptyComponent={renderEmptyState}
        onRefresh={refreshBooks}
        refreshing={loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius.medium,
    paddingHorizontal: dimensions.padding.medium,
    marginBottom: dimensions.margin.medium,
    height: 50,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  searchIcon: {
    marginRight: dimensions.margin.small,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: colors.text,
    fontSize: dimensions.fontSize.medium,
  },
  dailyContentCard: {
    ...globalStyles.card,
    marginBottom: dimensions.margin.medium,
  },
  dailyContentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: dimensions.margin.small,
  },
  dailyContentTitle: {
    fontSize: dimensions.fontSize.medium
  },
  bookTitle: {
    fontSize: dimensions.fontSize.large,
    fontWeight: 'bold',
    marginBottom: dimensions.margin.small,
  },
  bookAuthor: {
    fontSize: dimensions.fontSize.medium,
    color: colors.textSecondary,
    marginBottom: dimensions.margin.small,
  },
  contentPreview: {
    fontSize: dimensions.fontSize.medium,
    color: colors.textSecondary,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: dimensions.padding.large,
  },
  emptyStateImage: {
    width: 200,
    height: 200,
    marginBottom: dimensions.margin.large,
  },
  emptyStateText: {
    fontSize: dimensions.fontSize.large,
    textAlign: 'center',
    marginBottom: dimensions.margin.medium,
  },
  uploadButton: {
    width: '80%',
    maxWidth: 300,
  },
  emptyList: {
    padding: dimensions.padding.large,
  },
});

