/**
 * Currency Formatting Utilities for PATINA Luxury E-Commerce
 *
 * Requirements:
 * - Keeps raw numeric value intact (no USD -> VND rate conversion)
 * - Strips any existing '$' and 'USD'
 * - Formats numbers with comma thousands separator (e.g. 1,250)
 * - Appends 'VND' suffix
 */

/**
 * Standard VND formatter for product grid, catalog, cards and detail views
 * Example: "$1,290 USD" -> "1,290 VND", "$420" -> "420 VND"
 */
export function formatPriceVND(value) {
  if (value === null || value === undefined || value === '') return '';
  const str = String(value).trim();
  
  // Extract pure digits from the string
  const numStr = str.replace(/[^0-9]/g, '');
  if (!numStr) {
    return str.replace(/\$/g, '').replace(/USD/gi, '').trim() + ' VND';
  }
  
  const num = parseInt(numStr, 10);
  return `${num.toLocaleString('en-US')} VND`;
}

/**
 * Dedicated price formatter for Product Rail hanging tag
 * Example: "$1,250" -> "1,250 VND", "$850" -> "850 VND"
 */
export function formatRailPrice(tagOrPrice) {
  return formatPriceVND(tagOrPrice);
}

export default formatPriceVND;
