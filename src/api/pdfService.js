/**
 * pdfService.js
 * Service for handling business logic
 */

class PdfService {
  async process(data) {
    try {
      return { success: true, data };
    } catch (error) {
      throw new Error(`Error in pdfService.js: ${error.message}`);
    }
  }
}

module.exports = new PdfService();