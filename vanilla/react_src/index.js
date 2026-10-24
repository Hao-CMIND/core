/**
 * CoreUI React Public Exports
 * Phase 1: Foundation Infrastructure, Core Hooks & Primitive Components
 */

// Components
export { CConditionalPortal } from './components/CConditionalPortal.jsx'
export { CFocusTrap } from './components/CFocusTrap.jsx'

// Hooks
export { useForkedRef } from './hooks/useForkedRef.js'
export { useDebouncedCallback } from './hooks/useDebouncedCallback.js'
export { usePopper } from './hooks/usePopper.js'

// Utilities
export { isRTL } from './utils/isRTL.js'
export { isInViewport } from './utils/isInViewport.js'
export { getNextActiveElement } from './utils/getNextActiveElement.js'
export { getNextSibling, getPreviousSibling } from './utils/getPreviousSibling.js'
export { getStyle } from './utils/getStyle.js'
export {
  getTransitionDurationFromElement,
  execute,
  executeAfterTransition,
} from './utils/transition.js'
export { getRTLPlacement } from './utils/getRTLPlacement.js'
export {
  colorPropType,
  alignPropType,
  gradientColorPropType,
  placementPropType,
  roundedPropType,
  textColorPropType,
  triggerPropType,
} from './utils/props.js'
