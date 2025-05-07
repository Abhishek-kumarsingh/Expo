/**
 * ReadingScreen.js
 */

import React, { useState, useContext, useEffect } from 'react';
import { 
  View, 
  Text,
  StyleSheet, 
  TouchableOpacity, 
  Animated, 
  Dimensions 
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Slider from '@react-native-community/slider';

// Import components
import PageDisplay from '../components/PageDisplay';
import LoadingIndicator from '../components/LoadingIndicator';

// Import contexts
import BookContext from '../contexts/BookContext';

// Import constants
import colors from '../constants/colors';
import dimensions from '../constants/dimensions';
import strings from '../constants/strings';

const { width } = Dimensions.get('window');

const ReadingScreen = ({ route, navigation }) => {
  const { bookId } = route.params;
  const { getBook, updateBookProgress } = useContext(BookContext);
  const [book, setBook] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [fontSize, setFontSize] = useState(18);
  const [theme, setTheme] = useState('light');
  const [showControls, setShowControls] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Animation values
  const controlsOpacity = new Animated.Value(0);
  
  // Load book data
  useEffect(() => {
    const loadBook = async () => {
      setLoading(true);
      const bookData = getBook(bookId);
      if (bookData) {
        setBook(bookData);
        setCurrentPage(bookData.currentPage || 1);
      }
      setLoading(false);
    };
    
    loadBook();
  }, [bookId, getBook]);
  
  // Update book progress when page changes
  useEffect(() => {
    if (book && book.pages) {
      updateBookProgress(bookId, currentPage, book.pages.length);
    }
  }, [currentPage, book, bookId, updateBookProgress]);
  
  // Toggle controls
  const toggleControls = () => {
    if (showControls) {
      Animated.timing(controlsOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => setShowControls(false));
    } else {
      setShowControls(true);
      Animated.timing(controlsOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };
  
  // Handle page change
  const handlePageChange = (page) => {
    if (page < 1 || (book && page > book.pages.length)) {
      return;
    }
    setCurrentPage(page);
  };
  
  // Handle back button
  const handleBack = () => {
    navigation.goBack();
  };
  
  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };
  
  if (loading) {
    return <LoadingIndicator fullScreen />;
  }
  
  if (!book || !book.pages || book.pages.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme === 'light' ? colors.surface : colors.dark }]}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color={theme === 'light' ? colors.text : colors.light} />
        </TouchableOpacity>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color={theme === 'light' ? colors.text : colors.light} />
          <Text style={[styles.errorText, { color: theme === 'light' ? colors.text : colors.light }]}>
            No content available for this book.
          </Text>
        </View>
      </View>
    );
  }
  
  return (
    <View style={[styles.container, { backgroundColor: theme === 'light' ? colors.surface : colors.dark }]}>
      <TouchableOpacity 
        style={styles.contentContainer} 
        activeOpacity={1}
        onPress={toggleControls}
      >
        <PageDisplay 
          content={book.pages[currentPage - 1]}
          fontSize={fontSize}
          theme={theme}
          onPageChange={handlePageChange}
          currentPage={currentPage}
          totalPages={book.pages.length}
        />
      </TouchableOpacity>
      
      {showControls && (
        <Animated.View style={[styles.controls, { opacity: controlsOpacity }]}>
          <View style={styles.topControls}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Ionicons name="arrow-back" size={24} color={colors.surface} />
            </TouchableOpacity>
            <View style={styles.pageInfo}>
              <Text style={styles.pageInfoText}>
                {currentPage} / {book.pages.length}
              </Text>
            </View>
          </View>
          
          <View style={styles.bottomControls}>
            <View style={styles.controlRow}>
              <Text style={styles.controlLabel}>{strings.screens.reading.fontSizeLabel}</Text>
              <View style={styles.sliderContainer}>
                <Ionicons name="text" size={16} color={colors.surface} />
                <Slider
                  style={styles.slider}
                  minimumValue={14}
                  maximumValue={24}
                  step={1}
                  value={fontSize}
                  onValueChange={setFontSize}
                  minimumTrackTintColor={colors.primary}
                  maximumTrackTintColor={colors.border}
                  thumbTintColor={colors.primary}
                />
                <Ionicons name="text" size={24} color={colors.surface} />
              </View>
            </View>
            
            <View style={styles.controlRow}>
              <Text style={styles.controlLabel}>{strings.screens.reading.themeLabel}</Text>
              <TouchableOpacity style={styles.themeButton} onPress={toggleTheme}>
                <Ionicons 
                  name={theme === 'light' ? 'moon' : 'sunny'} 
                  size={24} 
                  color={colors.surface} 
                />
              </TouchableOpacity>
            </View>
            
            <View style={styles.navigationButtons}>
              <TouchableOpacity 
                style={[styles.navButton, currentPage <= 1 && styles.disabledButton]} 
                onPress={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
              >
                <Ionicons name="chevron-back" size={24} color={colors.surface} />
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.navButton, currentPage >= book.pages.length && styles.disabledButton]} 
                onPress={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= book.pages.length}
              >
                <Ionicons name="chevron-forward" size={24} color={colors.surface} />
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'space-between',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: dimensions.padding.medium,
  },
  backButton: {
    padding: dimensions.padding.small,
  },
  pageInfo: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: dimensions.padding.medium,
    paddingVertical: dimensions.padding.small,
    borderRadius: dimensions.borderRadius.medium,
  },
  pageInfoText: {
    color: colors.surface,
    fontSize: dimensions.fontSize.small,
  },
  bottomControls: {
    padding: dimensions.padding.medium,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: dimensions.margin.medium,
  },
  controlLabel: {
    color: colors.surface,
    fontSize: dimensions.fontSize.medium,
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '60%',
  },
  slider: {
    flex: 1,
    marginHorizontal: dimensions.margin.small,
  },
  themeButton: {
    padding: dimensions.padding.small,
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: dimensions.margin.large,
  },
  navButton: {
    backgroundColor: colors.primary,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: colors.textSecondary,
    opacity: 0.5,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: dimensions.padding.large,
  },
  errorText: {
    fontSize: dimensions.fontSize.medium,
    textAlign: 'center',
    marginTop: dimensions.margin.medium,
  },
});

export default ReadingScreen;

