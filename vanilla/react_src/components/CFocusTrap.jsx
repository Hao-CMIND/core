import React, { Children, cloneElement, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  'details',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',')

/**
 * Checks whether an element is disabled.
 */
const isDisabled = (element) => {
  if (!element || element.nodeType !== Node.ELEMENT_NODE || element.classList.contains('disabled')) {
    return true
  }
  if ('disabled' in element && typeof element.disabled === 'boolean') {
    return element.disabled
  }
  return element.hasAttribute('disabled') && element.getAttribute('disabled') !== 'false'
}

/**
 * Checks whether target is a valid DOM node.
 */
const isDomNode = (element) => {
  if (!element || typeof element !== 'object') {
    return false
  }
  return 'nodeType' in element && typeof element.nodeType === 'number'
}

/**
 * Checks whether an element is visible and not hidden inside closed details.
 */
const isVisible = (element) => {
  if (!isDomNode(element) || element.getClientRects().length === 0) {
    return false
  }
  const isComputedVisible = getComputedStyle(element).getPropertyValue('visibility') === 'visible'
  const closedDetails = element.closest('details:not([open])')
  if (closedDetails && closedDetails !== element && element.closest('summary')?.parentNode !== closedDetails) {
    return false
  }
  return isComputedVisible
}

/**
 * Queries all focusable and visible elements inside container.
 */
const getFocusableElements = (container) => {
  return [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
    (element) => !isDisabled(element) && isVisible(element),
  )
}

/**
 * Gets ref from a React element (supports React 18/19 ref conventions).
 */
const getElementRef = (element) => {
  if (Number('19.2.7'.split?.('.')[0] ?? 18) <= 18 && 'ref' in element && element.ref !== undefined) {
    return element.ref
  }
  if (element.props && typeof element.props === 'object' && 'ref' in element.props) {
    return element.props.ref
  }
  return undefined
}

/**
 * Composes multiple refs.
 */
const forkRefs = (...refs) => {
  return (value) => {
    refs.forEach((ref) => {
      if (ref) {
        if (typeof ref === 'function') {
          ref(value)
        } else {
          try {
            ref.current = value
          } catch {
            // Ignore ref assignment errors
          }
        }
      }
    })
  }
}

/**
 * FocusTrap component to trap focus inside a designated container and optional additionalContainer.
 * Source: vanilla/react_dist/components/CFocusTrap.D9_HmD6X.js
 */
export const CFocusTrap = ({
  active = true,
  additionalContainer,
  children,
  focusFirstElement = false,
  onActivate,
  onDeactivate,
  restoreFocus = true,
}) => {
  const containerRef = useRef(null)
  const previousActiveElementRef = useRef(null)
  const isActiveRef = useRef(false)
  const directionRef = useRef('forward')
  const lastTargetContainerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const additional = additionalContainer?.current || null

    if (!active || !container) {
      if (isActiveRef.current) {
        if (restoreFocus && previousActiveElementRef.current?.isConnected) {
          previousActiveElementRef.current.focus({ preventScroll: true })
        }
        onDeactivate?.()
        isActiveRef.current = false
        previousActiveElementRef.current = null
      }
      return
    }

    previousActiveElementRef.current = document.activeElement
    isActiveRef.current = true

    if (focusFirstElement) {
      const focusables = getFocusableElements(container)
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true })
      } else {
        container.focus({ preventScroll: true })
      }
    } else {
      container.focus({ preventScroll: true })
    }

    onActivate?.()

    const handleFocusIn = (event) => {
      if (containerRef.current !== lastTargetContainerRef.current) {
        return
      }

      const target = event.target
      if (
        target === document ||
        target === container ||
        container.contains(target) ||
        (additional && (target === additional || additional.contains(target)))
      ) {
        return
      }

      const focusables = getFocusableElements(container)
      if (focusables.length === 0) {
        container.focus({ preventScroll: true })
        return
      }

      if (directionRef.current === 'backward') {
        focusables.at(-1)?.focus({ preventScroll: true })
      } else {
        focusables[0].focus({ preventScroll: true })
      }
    }

    const handleKeyDown = (event) => {
      if (event.key !== 'Tab') {
        return
      }

      lastTargetContainerRef.current = container
      directionRef.current = event.shiftKey ? 'backward' : 'forward'

      const containerFocusables = getFocusableElements(container)
      const additionalFocusables = additional ? getFocusableElements(additional) : []

      if (containerFocusables.length === 0 && additionalFocusables.length === 0) {
        event.preventDefault()
        return
      }

      const allFocusables = [...containerFocusables, ...additionalFocusables]
      const first = allFocusables[0]
      const last = allFocusables.at(-1)
      const currentActive = document.activeElement

      if (event.shiftKey && currentActive === first) {
        event.preventDefault()
        last?.focus()
        return
      }

      if (!event.shiftKey && currentActive === last) {
        event.preventDefault()
        first?.focus()
        return
      }

      if (!additional) {
        return
      }

      const inContainer = containerFocusables.includes(currentActive)
      const inAdditional = additionalFocusables.includes(currentActive)

      if (inContainer) {
        const index = containerFocusables.indexOf(currentActive)
        if (!event.shiftKey && index === containerFocusables.length - 1 && additionalFocusables.length > 0) {
          event.preventDefault()
          additionalFocusables[0].focus({ preventScroll: true })
        } else if (event.shiftKey && index === 0 && additionalFocusables.length > 0) {
          event.preventDefault()
          additionalFocusables.at(-1)?.focus({ preventScroll: true })
        }
      } else if (inAdditional) {
        const index = additionalFocusables.indexOf(currentActive)
        if (!event.shiftKey && index === additionalFocusables.length - 1 && containerFocusables.length > 0) {
          event.preventDefault()
          containerFocusables[0].focus({ preventScroll: true })
        } else if (event.shiftKey && index === 0 && containerFocusables.length > 0) {
          event.preventDefault()
          containerFocusables.at(-1)?.focus({ preventScroll: true })
        }
      }
    }

    container.addEventListener('keydown', handleKeyDown, true)
    if (additional) {
      additional.addEventListener('keydown', handleKeyDown, true)
    }
    document.addEventListener('focusin', handleFocusIn, true)

    return () => {
      container.removeEventListener('keydown', handleKeyDown, true)
      if (additional) {
        additional.removeEventListener('keydown', handleKeyDown, true)
      }
      document.removeEventListener('focusin', handleFocusIn, true)

      if (restoreFocus && previousActiveElementRef.current?.isConnected) {
        previousActiveElementRef.current.focus({ preventScroll: true })
      }
      if (isActiveRef.current) {
        onDeactivate?.()
        isActiveRef.current = false
      }
      previousActiveElementRef.current = null
    }
  }, [active, additionalContainer, focusFirstElement, onActivate, onDeactivate, restoreFocus])

  const child = Children.only(children)
  const mergedRef = forkRefs(getElementRef(child), (node) => {
    containerRef.current = node
  })

  return cloneElement(child, { ref: mergedRef })
}

CFocusTrap.propTypes = {
  active: PropTypes.bool,
  additionalContainer: PropTypes.shape({ current: PropTypes.any }),
  children: PropTypes.element.isRequired,
  focusFirstElement: PropTypes.bool,
  onActivate: PropTypes.func,
  onDeactivate: PropTypes.func,
  restoreFocus: PropTypes.bool,
}

CFocusTrap.displayName = 'CFocusTrap'
