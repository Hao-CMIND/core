/**
 * Finds sibling elements matching an optional selector.
 * Source: vanilla/react_dist/components/getPreviousSibling.faAZfTsr.js
 */

/**
 * Gets the next matching sibling element.
 *
 * @param {Element} element - Starting element
 * @param {string} [selector] - CSS selector to match against
 * @returns {Element | null} Matching sibling or null
 */
export const getNextSibling = (element, selector) => {
  let sibling = element.nextElementSibling
  if (!selector) {
    return sibling
  }
  while (sibling) {
    if (sibling.matches(selector)) {
      return sibling
    }
    sibling = sibling.nextElementSibling
  }
  return null
}

/**
 * Gets the previous matching sibling element.
 *
 * @param {Element} element - Starting element
 * @param {string} [selector] - CSS selector to match against
 * @returns {Element | null} Matching sibling or null
 */
export const getPreviousSibling = (element, selector) => {
  let sibling = element.previousElementSibling
  if (!selector) {
    return sibling
  }
  while (sibling) {
    if (sibling.matches(selector)) {
      return sibling
    }
    sibling = sibling.previousElementSibling
  }
  return null
}
