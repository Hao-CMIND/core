/**
 * Retrieves the computed CSS property value of a DOM element.
 * Source: vanilla/react_dist/example/getStyle.C0656o2q.js
 *
 * @param {string} property - CSS property name
 * @param {Element} [element] - Target element (defaults to document.body)
 * @returns {string | undefined} Trimmed computed value
 */
export const getStyle = (property, element) => {
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    const targetElement = element ?? document.body
    return window.getComputedStyle(targetElement, null).getPropertyValue(property).replace(/^\s/, '')
  }
}
