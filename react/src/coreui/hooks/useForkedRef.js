import { useMemo } from 'react'

/**
 * Assigns a value to a React ref (handling both callback refs and object refs).
 *
 * @param {import('react').Ref<any>} ref - Ref to receive value
 * @param {any} value - Value to assign
 */
const setRef = (ref, value) => {
  if (ref != null) {
    if (typeof ref === 'function') {
      ref(value)
    } else {
      try {
        ref.current = value
      } catch {
        throw new Error(`Cannot assign value "${value}" to ref "${ref}"`)
      }
    }
  }
}

/**
 * Merges multiple refs into a single callback ref.
 * Source: vanilla/react_dist/example/useForkedRef.ByJc02HW.js
 *
 * @param {...import('react').Ref<any>} refs - Refs to merge
 * @returns {import('react').RefCallback<any> | null} Merged ref callback or null if all nullish
 */
export const useForkedRef = (...refs) => {
  return useMemo(
    () => {
      if (refs.every((ref) => ref == null)) {
        return null
      }
      return (element) => {
        refs.forEach((ref) => {
          setRef(ref, element)
        })
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    refs,
  )
}
