/**
 * textSegmenter.js
 */

class TextSegmenter {
  /**
   * Segments text into pages based on character count
   * @param {string} text - The full text to segment
   * @param {number} charsPerPage - Characters per page
   * @returns {Array} Array of text segments
   */
  segmentByCharCount(text, charsPerPage = 2000) {
    const pages = [];
    let currentIndex = 0;
    
    while (currentIndex < text.length) {
      // Get the next chunk of text
      let endIndex = Math.min(currentIndex + charsPerPage, text.length);
      
      // Try to end at a sentence or paragraph break if possible
      if (endIndex < text.length) {
        // Look for paragraph break
        const paragraphBreak = text.lastIndexOf('\n\n', endIndex);
        if (paragraphBreak > currentIndex && paragraphBreak > endIndex - 200) {
          endIndex = paragraphBreak + 2;
        } else {
          // Look for sentence break
          const sentenceBreak = text.lastIndexOf('. ', endIndex);
          if (sentenceBreak > currentIndex) {
            endIndex = sentenceBreak + 2;
          }
        }
      }
      
      // Add the segment to the pages array
      pages.push(text.substring(currentIndex, endIndex));
      
      // Move to the next segment
      currentIndex = endIndex;
    }
    
    return pages;
  }
}

export default new TextSegmenter();

