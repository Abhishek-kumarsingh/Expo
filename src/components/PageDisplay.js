/**
 * PageDisplay.js
 */

import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import colors from '../constants/colors';
import dimensions from '../constants/dimensions';

const PageDisplay = ({ 
  content, 
  fontSize = dimensions.fontSize.medium,
  theme = 'light',
  onPageChange,
  currentPage,
  totalPages,
}) => {
  const [showControls, setShowControls] = useState(false);

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  // Apply theme styles
  const themeStyles = {
    backgroundColor: theme === 'light' ? colors.surface : colors.dark,
    color: theme === 'light' ? colors.text : colors.light,
  };

  return (
    <View style={[styles.container, { backgroundColor: themeStyles.backgroundColor }]}>
      <TouchableOpacity 
        style={styles.contentContainer} 
        activeOpacity={1}
        onPress={toggleControls}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={[styles.content, { fontSize, color: themeStyles.color }]}>
            {content}
          </Text>
        </ScrollView>
      </TouchableOpacity>

      {showControls && (
        <View style={styles.controls}>
          <TouchableOpacity 
            style={[styles.controlButton, currentPage <= 1 && styles.disabledButton]} 
            onPress={handlePrevPage}
            disabled={currentPage <= 1}
          >
            <Text style={styles.controlButtonText}>Previous</Text>
          </TouchableOpacity>
          
          <Text style={styles.pageIndicator}>
            {currentPage} / {totalPages}
          </Text>
          
          <TouchableOpacity 
            style={[styles.controlButton, currentPage >= totalPages && styles.disabledButton]} 
            onPress={handleNextPage}
            disabled={currentPage >= totalPages}
          >
            <Text style={styles.controlButtonText}>Next</Text>
          </TouchableOpacity>
        </View>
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
    padding: dimensions.padding.medium,
  },
  scrollContent: {
    paddingBottom: dimensions.padding.large,
  },
  content: {
    lineHeight: 24,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: dimensions.padding.medium,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  controlButton: {
    padding: dimensions.padding.small,
    borderRadius: dimensions.borderRadius.small,
    backgroundColor: colors.primary,
  },
  disabledButton: {
    backgroundColor: colors.border,
  },
  controlButtonText: {
    color: colors.surface,
    fontWeight: '600',
  },
  pageIndicator: {
    color: colors.surface,
    fontSize: dimensions.fontSize.medium,
  },
});

export default PageDisplay;

