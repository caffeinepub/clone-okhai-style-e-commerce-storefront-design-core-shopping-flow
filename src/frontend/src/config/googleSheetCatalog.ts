/**
 * Google Sheet Catalog Configuration
 * 
 * This is the single source of truth for the Google Sheet that powers the product catalog.
 * 
 * To use your own Google Sheet:
 * 1. Create a Google Sheet with the following columns (in any order):
 *    - id: Unique product identifier (text)
 *    - name: Product name (text)
 *    - description: Product description (text)
 *    - price: Price in cents (number, e.g., 2999 for $29.99)
 *    - category: Product category (text)
 *    - imageUrl: Full URL to product image (text)
 * 
 * 2. Fill in your product data starting from row 2 (row 1 should contain column headers)
 * 
 * 3. Publish your sheet to the web:
 *    - File > Share > Publish to web
 *    - Choose "Entire Document" or specific sheet
 *    - Select "Comma-separated values (.csv)" as format
 *    - Click "Publish"
 * 
 * 4. Copy the published URL and set it as VITE_GOOGLE_SHEET_CSV_URL environment variable
 *    The URL should look like: https://docs.google.com/spreadsheets/d/e/{SHEET_ID}/pub?output=csv
 * 
 * Example Google Sheet structure:
 * | id | name          | description                    | price | category    | imageUrl                        |
 * |----|---------------|--------------------------------|-------|-------------|---------------------------------|
 * | 1  | Woven Basket  | Handcrafted bamboo basket      | 4500  | Home Decor  | https://example.com/basket.jpg  |
 * | 2  | Silk Scarf    | Pure silk hand-dyed scarf      | 7500  | Accessories | https://example.com/scarf.jpg   |
 */

/**
 * The published Google Sheet CSV export URL (fallback for development).
 * In production, set VITE_GOOGLE_SHEET_CSV_URL environment variable.
 */
const GOOGLE_SHEET_CSV_URL = 
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vQxample/pub?output=csv';

/**
 * Known placeholder URL that should be treated as misconfigured.
 */
const PLACEHOLDER_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQxample/pub?output=csv';

/**
 * Request configuration for fetching the Google Sheet.
 * Adjust timeout or add other fetch options as needed.
 */
export const FETCH_CONFIG = {
  timeout: 10000, // 10 seconds
};

/**
 * Get the effective Google Sheet CSV URL.
 * Checks environment variable first, then falls back to the constant.
 * Throws an error if the URL is the known placeholder.
 */
export function getGoogleSheetUrl(): string {
  const envUrl = import.meta.env.VITE_GOOGLE_SHEET_CSV_URL;
  const effectiveUrl = envUrl || GOOGLE_SHEET_CSV_URL;

  if (effectiveUrl === PLACEHOLDER_URL) {
    throw new Error(
      'Google Sheet URL is not configured. Please set VITE_GOOGLE_SHEET_CSV_URL environment variable with your published Google Sheet CSV URL.'
    );
  }

  return effectiveUrl;
}
