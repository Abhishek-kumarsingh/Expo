/**
 * pdfExtractor.js
 */

import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { PDFDocument } from 'pdf-lib';

class PdfExtractor {
  async extractText(filePath) {
    try {
      // Read the PDF file as binary data
      const fileData = await FileSystem.readAsStringAsync(filePath, { encoding: FileSystem.EncodingType.Base64 });
      
      // Convert base64 to ArrayBuffer
      const uint8Array = this._base64ToUint8Array(fileData);
      
      // Load the PDF document
      const pdfDoc = await PDFDocument.load(uint8Array);
      
      // Get the number of pages
      const pageCount = pdfDoc.getPageCount();
      
      // Extract text from each page
      const pages = [];
      for (let i = 0; i < pageCount; i++) {
        // This is a simplified version - in a real app, you would use
        // a proper PDF text extraction library like pdf.js
        const page = pdfDoc.getPage(i);
        const text = await this._extractPageText(page);
        pages.push(text);
      }
      
      return {
        title: this._extractTitle(filePath, pages[0]),
        pageCount,
        pages,
      };
    } catch (error) {
      console.error('Error extracting PDF text:', error);
      throw new Error('Failed to extract text from PDF');
    }
  }
  
  _base64ToUint8Array(base64) {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }
  
  async _extractPageText(page) {
    // This is a placeholder - in a real app, you would use a proper PDF text extraction method
    // For demonstration purposes, we're returning a sample text
    return "This is sample text extracted from a PDF page. In a real application, you would use a proper PDF text extraction library to get the actual content from the page.";
  }
  
  _extractTitle(filePath, firstPageText) {
    // Try to extract title from the first page, or use filename
    const fileName = filePath.split('/').pop();
    const nameWithoutExtension = fileName.replace('.pdf', '');
    
    // In a real app, you might try to extract the title from the first page content
    // For now, just use the filename
    return nameWithoutExtension;
  }
}

export default new PdfExtractor();

