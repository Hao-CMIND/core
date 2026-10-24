import { useCallback, useRef } from 'react'
import { createPopper } from '@popperjs/core'

/**
 * React hook to initialize and control a Popper.js instance.
 * Source: vanilla/react_dist/components/usePopper.UErRZBs8.js
 *
 * @returns {{
 *   popper: import('@popperjs/core').Instance | undefined,
 *   initPopper: (referenceElement: Element | import('@popperjs/core').VirtualElement, popperElement: HTMLElement, options?: Partial<import('@popperjs/core').OptionsGeneric<any>>) => void,
 *   destroyPopper: () => void,
 *   updatePopper: (options?: Partial<import('@popperjs/core').OptionsGeneric<any>>) => void
 * }}
 */
export const usePopper = () => {
  const popperRef = useRef(undefined)
  const popperElementRef = useRef(null)

  const initPopper = useCallback((referenceElement, popperElement, options) => {
    popperRef.current?.destroy()
    popperRef.current = createPopper(referenceElement, popperElement, options)
    popperElementRef.current = popperElement
  }, [])

  const destroyPopper = useCallback(() => {
    const popperInstance = popperRef.current
    if (popperInstance && popperElementRef.current) {
      popperInstance.destroy()
    }
    popperRef.current = undefined
  }, [])

  const updatePopper = useCallback((options) => {
    const popperInstance = popperRef.current
    if (popperInstance && options) {
      popperInstance.setOptions(options)
    }
    if (popperInstance) {
      popperInstance.update()
    }
  }, [])

  return {
    popper: popperRef.current,
    initPopper,
    destroyPopper,
    updatePopper,
  }
}
