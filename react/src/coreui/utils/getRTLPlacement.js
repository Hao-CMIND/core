import { isRTL } from './isRTL.js'
import { executeAfterTransition } from './transition.js'

/**
 * Adjusts placement based on document/element RTL direction.
 * Source: vanilla/react_dist/components/getRTLPlacement.BtlmlwmP.js
 *
 * @param {string} placement - Original placement string (e.g. 'left', 'right')
 * @param {Element} [element] - Element context to test RTL against
 * @returns {string} Flipped or original placement
 */
export const getRTLPlacement = (placement, element) => {
  switch (placement) {
    case 'right':
      return isRTL(element) ? 'left' : 'right'
    case 'left':
      return isRTL(element) ? 'right' : 'left'
    default:
      return placement
  }
}

export { executeAfterTransition }
