/**
 * useDailyContent.js
 */

import { useState, useEffect, useContext } from 'react';
import BookContext from '../contexts/BookContext';
import storage from '../lib/storage';

const DAILY_CONTENT_KEY = 'daily_content';
const DAILY_CONTENT_DATE_KEY = 'daily_content_date';

const useDailyContent = () => {
  const [dailyContent, setDailyContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const { books } = useContext(BookContext);

  useEffect(() => {
    loadDailyContent();
  }, [books]);

  const loadDailyContent = async () => {
    setLoading(true);
    
    try {
      // Check if we already have content for today
      const storedDate = await storage.load(DAILY_CONTENT_DATE_KEY);
      const today = new Date().toDateString();
      
      if (storedDate === today) {
        // We already have content for today, load it
        const content = await storage.load(DAILY_CONTENT_KEY);
        if (content) {
          setDailyContent(content);
          setLoading(false);
          return;
        }
      }
      
      // We need to generate new content for today
      await generateDailyContent();
      
      // Save today's date
      await storage.save(DAILY_CONTENT_DATE_KEY, today);
    } catch (error) {
      console.error('Error loading daily content:', error);
    }
    
    setLoading(false);
  };

  const generateDailyContent = async () => {
    // If no books, return null
    if (!books || books.length === 0) {
      setDailyContent(null);
      return;
    }
    
    // Select a random book
    const randomIndex = Math.floor(Math.random() * books.length);
    const selectedBook = books[randomIndex];
    
    // If the book has pages, select a random page
    if (selectedBook.pages && selectedBook.pages.length > 0) {
      const randomPageIndex = Math.floor(Math.random() * selectedBook.pages.length);
      const pageContent = selectedBook.pages[randomPageIndex];
      
      // Create daily content object
      const content = {
        bookId: selectedBook.id,
        bookTitle: selectedBook.title,
        author: selectedBook.author,
        pageNumber: randomPageIndex + 1,
        content: pageContent.substring(0, 500) + '...',
      };
      
      setDailyContent(content);
      await storage.save(DAILY_CONTENT_KEY, content);
    } else {
      setDailyContent(null);
    }
  };

  return {
    dailyContent,
    loading,
    refreshDailyContent: loadDailyContent,
  };
};

export default useDailyContent;

