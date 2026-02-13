import { getGoogleSheetUrl, FETCH_CONFIG } from '@/config/googleSheetCatalog';
import type { Product } from '@/backend';

/**
 * Google Sheet Product Row Schema
 * 
 * Expected columns in the Google Sheet (case-insensitive, order doesn't matter):
 * - id: Unique product identifier (required, string)
 * - name: Product name (required, string)
 * - description: Product description (required, string)
 * - price: Price in cents (required, number - e.g., 2999 for $29.99)
 * - category: Product category (required, string)
 * - imageUrl: Full URL to product image (required, string)
 * 
 * Rows missing any required field will be skipped with a console warning.
 * Invalid price values (non-numeric) will cause the row to be skipped.
 */

interface RawProductRow {
  id?: string;
  name?: string;
  description?: string;
  price?: string;
  category?: string;
  imageUrl?: string;
  [key: string]: string | undefined;
}

/**
 * Parse CSV text into an array of objects.
 * Handles both LF and CRLF line endings, and trims carriage returns from values.
 */
function parseCSV(csvText: string): RawProductRow[] {
  // Split by both CRLF and LF to handle different line endings
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) {
    throw new Error('CSV must have at least a header row and one data row');
  }

  // Parse header row (normalize to lowercase for case-insensitive matching)
  const headerLine = lines[0];
  const headers = parseCSVLine(headerLine).map(h => h.toLowerCase().trim().replace(/\r$/, ''));

  // Parse data rows
  const rows: RawProductRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue; // Skip empty lines

    const values = parseCSVLine(line);
    const row: RawProductRow = {};
    
    headers.forEach((header, index) => {
      if (values[index] !== undefined) {
        // Trim and remove trailing carriage returns
        row[header] = values[index].trim().replace(/\r$/, '');
      }
    });

    rows.push(row);
  }

  return rows;
}

/**
 * Parse a single CSV line, handling quoted fields and escaped quotes.
 */
function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Escaped quote
        current += '"';
        i++; // Skip next quote
      } else {
        // Toggle quote mode
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      // End of field
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }

  // Add last field
  result.push(current);

  return result;
}

/**
 * Validate and convert a raw product row into a Product object.
 * Returns null if the row is invalid (missing required fields or invalid data).
 */
function validateAndConvertRow(row: RawProductRow, rowIndex: number): Product | null {
  const requiredFields = ['id', 'name', 'description', 'price', 'category', 'imageurl'];
  const missingFields = requiredFields.filter(field => !row[field]);

  if (missingFields.length > 0) {
    console.warn(
      `Row ${rowIndex + 2} skipped: missing required fields: ${missingFields.join(', ')}`
    );
    return null;
  }

  // Convert price to number (cents)
  const priceStr = row.price!;
  const priceNum = Number(priceStr);

  if (isNaN(priceNum) || priceNum < 0) {
    console.warn(
      `Row ${rowIndex + 2} skipped: invalid price value "${priceStr}" (must be a non-negative number)`
    );
    return null;
  }

  // Convert to integer cents
  const priceInCents = Math.round(priceNum);

  return {
    id: row.id!,
    name: row.name!,
    description: row.description!,
    price: BigInt(priceInCents),
    category: row.category!,
    imageUrl: row.imageurl!,
  };
}

/**
 * Fetch and parse products from the configured Google Sheet.
 * 
 * @throws Error if the fetch fails, the response is not OK, or CSV parsing fails
 * @returns Array of validated Product objects
 */
export async function fetchGoogleSheetProducts(): Promise<Product[]> {
  try {
    // Get the effective URL (throws if misconfigured)
    const url = getGoogleSheetUrl();

    // Set up timeout with AbortController
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_CONFIG.timeout);

    try {
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(
          `Failed to fetch Google Sheet: ${response.status} ${response.statusText}`
        );
      }

      const csvText = await response.text();
      
      if (!csvText || csvText.trim().length === 0) {
        throw new Error('Google Sheet returned empty data');
      }

      const rawRows = parseCSV(csvText);
      
      // Validate and convert rows, filtering out invalid ones
      const products: Product[] = [];
      rawRows.forEach((row, index) => {
        const product = validateAndConvertRow(row, index);
        if (product) {
          products.push(product);
        }
      });

      if (products.length === 0) {
        throw new Error('No valid products found in Google Sheet');
      }

      console.log(`Successfully loaded ${products.length} products from Google Sheet`);
      return products;
    } catch (fetchError) {
      clearTimeout(timeoutId);
      
      // Handle timeout specifically
      if (fetchError instanceof Error && fetchError.name === 'AbortError') {
        throw new Error(
          `Request timed out after ${FETCH_CONFIG.timeout / 1000} seconds. Please check your internet connection and try again.`
        );
      }
      
      throw fetchError;
    }
  } catch (error) {
    console.error('Error fetching Google Sheet catalog:', error);
    throw error;
  }
}

/**
 * Derive unique categories from products.
 */
export function getCategoriesFromProducts(products: Product[]): string[] {
  const categorySet = new Set<string>();
  products.forEach(product => {
    if (product.category) {
      categorySet.add(product.category);
    }
  });
  return Array.from(categorySet).sort();
}

/**
 * Find a product by ID.
 */
export function findProductById(products: Product[], id: string): Product | null {
  return products.find(p => p.id === id) || null;
}
