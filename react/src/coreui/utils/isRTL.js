/**
 * Checks whether an element or the document is in Right-to-Left (RTL) mode.
 * Source: vanilla/react_dist/components/isRTL.BNqy-IkJ.js
 *
 * @param {Element} [element] - Optional DOM element to check for rtl direction
 * @returns {boolean} True if RTL, false otherwise
 */
export const isRTL = (element) => {
  if (typeof document !== 'undefined' && document.documentElement.dir === 'rtl') {
    return true
  }
  return element ? element.closest('[dir="rtl"]') !== null : false
}
