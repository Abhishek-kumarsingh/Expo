/**
 * BookContext.js
 */

import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

// Create context
const BookContext = createContext();

// Storage keys
const BOOKS_STORAGE_KEY = '@e_page_books';

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load books from storage on mount
  useEffect(() => {
    loadBooks();
  }, []);

  // Load books from AsyncStorage
  const loadBooks = async () => {
    try {
      setLoading(true);
      const storedBooks = await AsyncStorage.getItem(BOOKS_STORAGE_KEY);
      
      if (storedBooks) {
        setBooks(JSON.parse(storedBooks));
      }
    } catch (error) {
      console.error('Error loading books:', error);
      Alert.alert('Error', 'Failed to load your books');
    } finally {
      setLoading(false);
    }
  };

  // Save books to AsyncStorage
  const saveBooks = async (updatedBooks) => {
    try {
      await AsyncStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(updatedBooks));
    } catch (error) {
      console.error('Error saving books:', error);
      throw new Error('Failed to save books');
    }
  };

  // Add a new book
  const addBook = async (book) => {
    try {
      const newBook = {
        ...book,
        id: Date.now().toString(),
        addedAt: new Date().toISOString(),
        currentPage: 0,
        lastReadAt: null,
      };
      
      const updatedBooks = [...books, newBook];
      setBooks(updatedBooks);
      await saveBooks(updatedBooks);
      
      return newBook;
    } catch (error) {
      console.error('Error adding book:', error);
      throw new Error('Failed to add book');
    }
  };

  // Get a book by ID
  const getBook = (id) => {
    return books.find(book => book.id === id);
  };

  // Update a book
  const updateBook = async (id, updates) => {
    try {
      const bookIndex = books.findIndex(book => book.id === id);
      
      if (bookIndex === -1) {
        throw new Error('Book not found');
      }
      
      const updatedBooks = [...books];
      updatedBooks[bookIndex] = {
        ...updatedBooks[bookIndex],
        ...updates,
      };
      
      setBooks(updatedBooks);
      await saveBooks(updatedBooks);
      
      return updatedBooks[bookIndex];
    } catch (error) {
      console.error('Error updating book:', error);
      throw new Error('Failed to update book');
    }
  };

  // Delete a book
  const deleteBook = async (id) => {
    try {
      const updatedBooks = books.filter(book => book.id !== id);
      setBooks(updatedBooks);
      await saveBooks(updatedBooks);
    } catch (error) {
      console.error('Error deleting book:', error);
      throw new Error('Failed to delete book');
    }
  };

  // Update reading progress
  const updateReadingProgress = async (id, pageNumber) => {
    try {
      return await updateBook(id, {
        currentPage: pageNumber,
        lastReadAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Error updating reading progress:', error);
      throw new Error('Failed to update reading progress');
    }
  };

  // Refresh books
  const refreshBooks = () => {
    loadBooks();
  };

  // Context value
  const value = {
    books,
    loading,
    addBook,
    getBook,
    updateBook,
    deleteBook,
    updateReadingProgress,
    refreshBooks,
  };

  return (
    <BookContext.Provider value={value}>
      {children}
    </BookContext.Provider>
  );
};

export default BookContext;

