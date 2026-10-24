/**
 * Utilities for computing transition durations and executing callbacks upon transition completion.
 * Sources:
 * - vanilla/react_dist/example/getTransitionDurationFromElement.CB9dqBQ-.js
 * - vanilla/react_dist/components/getRTLPlacement.BtlmlwmP.js
 */

/**
 * Calculates transition duration + delay of an element in milliseconds.
 *
 * @param {Element} element - DOM element to inspect
 * @returns {number} Duration in milliseconds
 */
export const getTransitionDurationFromElement = (element) => {
  if (!element) return 0

  let { transitionDuration, transitionDelay } = window.getComputedStyle(element)
  const floatTransitionDuration = Number.parseFloat(transitionDuration)
  const floatTransitionDelay = Number.parseFloat(transitionDelay)

  if (!floatTransitionDuration && !floatTransitionDelay) {
    return 0
  }

  transitionDuration = transitionDuration.split(',')[0]
  transitionDelay = transitionDelay.split(',')[0]

  return (Number.parseFloat(transitionDuration) + Number.parseFloat(transitionDelay)) * 1000
}

/**
 * Executes a callback if it is a function.
 *
 * @param {Function} [callback] - Callback to execute
 */
export const execute = (callback) => {
  if (typeof callback === 'function') {
    callback()
  }
}

/**
 * Executes a callback after an element finishes its transition or timeout occurs.
 *
 * @param {Function} callback - Callback function to run
 * @param {Element} transitionElement - Element undergoing transition
 * @param {boolean} [waitForTransition=true] - Whether to wait for transition
 */
export const executeAfterTransition = (callback, transitionElement, waitForTransition = true) => {
  if (!waitForTransition) {
    execute(callback)
    return
  }

  const duration = getTransitionDurationFromElement(transitionElement) + 5
  let called = false

  const handler = ({ target }) => {
    if (target === transitionElement) {
      called = true
      transitionElement.removeEventListener('transitionend', handler)
      execute(callback)
    }
  }

  transitionElement.addEventListener('transitionend', handler)
  setTimeout(() => {
    if (!called) {
      transitionElement.dispatchEvent(new Event('transitionend'))
    }
  }, duration)
}
