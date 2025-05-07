/**
 * UploadScreen.js
 */

import React, { useState, useContext } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput,
  ScrollView,
  Alert
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Import components
import Button from '../components/Button';
import LoadingIndicator from '../components/LoadingIndicator';

// Import contexts
import BookContext from '../contexts/BookContext';

// Import utilities
import pdfExtractor from '../lib/pdfExtractor';
import textSegmenter from '../lib/textSegmenter';

// Import constants
import colors from '../constants/colors';
import dimensions from '../constants/dimensions';
import strings from '../constants/strings';
import globalStyles from '../styles/globalStyles';

const UploadScreen = ({ navigation }) => {
  const { addBook } = useContext(BookContext);
  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Handle file selection
  const handleSelectFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true
      });
      
      if (result.canceled) {
        // User cancelled the picker
        return;
      }
      
      const file = result.assets[0];
      setSelectedFile({
        uri: file.uri,
        name: file.name,
        size: file.size,
        type: 'application/pdf'
      });
      
      // Try to extract title from filename
      if (file.name) {
        const nameWithoutExtension = file.name.replace('.pdf', '');
        setTitle(nameWithoutExtension);
      }
      
      setError(null);
    } catch (err) {
      setError('Error selecting file');
      console.error('Error selecting file:', err);
    }
  };
  
  // Handle upload
  const handleUpload = async () => {
    if (!selectedFile) {
      Alert.alert('Error', 'Please select a PDF file');
      return;
    }
    
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      // Extract text from PDF
      const extractedData = await pdfExtractor.extractText(selectedFile.uri);
      
      // Segment text into pages
      const pages = [];
      for (const pageText of extractedData.pages) {
        const segments = textSegmenter.segmentByCharCount(pageText);
        pages.push(...segments);
      }
      
      // Create book object
      const book = {
        title: title.trim(),
        author: author.trim() || 'Unknown Author',
        pages,
        pageCount: pages.length,
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
        fileType: selectedFile.type,
      };
      
      // Add book to library
      await addBook(book);
      
      // Navigate back to library
      Alert.alert('Success', 'Book uploaded successfully', [
        { text: 'OK', onPress: () => navigation.navigate('Library') }
      ]);
    } catch (err) {
      setError('Error processing PDF: ' + err.message);
      console.error('Error processing PDF:', err);
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) {
    return (
      <LoadingIndicator 
        fullScreen 
        text={strings.screens.upload.uploading} 
      />
    );
  }
  
  return (
    <ScrollView style={globalStyles.screenContainer}>
      <Text style={styles.title}>{strings.screens.upload.title}</Text>
      
      <TouchableOpacity 
        style={styles.fileSelector} 
        onPress={handleSelectFile}
      >
        <View style={styles.fileSelectorContent}>
          <Ionicons name="document-outline" size={48} color={colors.primary} />
          <Text style={styles.fileSelectorText}>
            {selectedFile ? selectedFile.name : strings.screens.upload.selectFile}
          </Text>
        </View>
      </TouchableOpacity>
      
      {selectedFile && (
        <View style={styles.fileInfo}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Size:</Text>
            <Text style={styles.infoValue}>
              {Math.round(selectedFile.size / 1024)} KB
            </Text>
          </View>
        </View>
      )}
      
      <View style={styles.formContainer}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Enter book title"
          placeholderTextColor={colors.textSecondary}
        />
        
        <Text style={styles.label}>Author</Text>
        <TextInput
          style={styles.input}
          value={author}
          onChangeText={setAuthor}
          placeholder="Enter author name (optional)"
          placeholderTextColor={colors.textSecondary}
        />
      </View>
      
      {error && (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={20} color={colors.error} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
      
      <Button 
        title={strings.buttons.upload} 
        onPress={handleUpload}
        disabled={!selectedFile || !title.trim()}
        style={styles.uploadButton}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: dimensions.fontSize.xlarge,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: dimensions.margin.large,
  },
  fileSelector: {
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: dimensions.borderRadius.medium,
    padding: dimensions.padding.large,
    marginBottom: dimensions.margin.medium,
  },
  fileSelectorContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileSelectorText: {
    marginTop: dimensions.margin.medium,
    fontSize: dimensions.fontSize.medium,
    color: colors.text,
    textAlign: 'center',
  },
  fileInfo: {
    ...globalStyles.card,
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
  formContainer: {
    marginBottom: dimensions.margin.large,
  },
  label: {
    fontSize: dimensions.fontSize.medium,
    color: colors.text,
    marginBottom: dimensions.margin.small,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: dimensions.borderRadius.medium,
    borderWidth: 1,
    borderColor: colors.border,
    padding: dimensions.padding.medium,
    fontSize: dimensions.fontSize.medium,
    color: colors.text,
    marginBottom: dimensions.margin.medium,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.error + '20',
    padding: dimensions.padding.medium,
    borderRadius: dimensions.borderRadius.medium,
    marginBottom: dimensions.margin.medium,
  },
  errorText: {
    color: colors.error,
    marginLeft: dimensions.margin.small,
    fontSize: dimensions.fontSize.medium,
  },
  uploadButton: {
    marginBottom: dimensions.margin.large,
  },
});

export default UploadScreen;

