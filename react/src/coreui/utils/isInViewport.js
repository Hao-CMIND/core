/**
 * Checks whether an element is completely within the viewport.
 * Source: vanilla/react_dist/components/isInViewport.DkyChnUE.js
 *
 * @param {Element} element - DOM element to inspect
 * @returns {boolean} True if entirely in viewport, false otherwise
 */
export const isInViewport = (element) => {
  const rect = element.getBoundingClientRect()
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth

  return (
    Math.floor(rect.top) >= 0 &&
    Math.floor(rect.left) >= 0 &&
    Math.floor(rect.bottom) <= viewportHeight &&
    Math.floor(rect.right) <= viewportWidth
  )
}
