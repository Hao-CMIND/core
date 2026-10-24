import { useCallback, useEffect, useRef } from 'react'

/**
 * Creates a debounced version of a callback function with automatic cleanup on unmount.
 * Source: vanilla/react_dist/components/useDebouncedCallback.DJCcybUW.js
 *
 * @param {Function} callback - Function to debounce
 * @param {number} delay - Debounce delay in milliseconds
 * @returns {Function} Debounced function
 */
export const useDebouncedCallback = (callback, delay) => {
  const timeoutRef = useRef()

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  return useCallback(
    (...args) => {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        clearTimeout(timeoutRef.current)
        callback(...args)
      }, delay)
    },
    [callback, delay],
  )
}
