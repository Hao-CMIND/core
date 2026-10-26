import React, { useEffect, useRef } from 'react'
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

export const CFocusTrap = ({
  active = true,
  additionalContainer,
  children,
  focusFirstElement = false,
  onActivate,
  onDeactivate,
  restoreFocus = true,
  ref,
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

    // 包裝元素為 display: contents 無法取得焦點；單一子元素時改以該子元素作為焦點目標（等同 dist cloneElement 後的行為）
    const focusTarget = container.children.length === 1 ? container.firstElementChild : container

    if (focusFirstElement) {
      const focusables = getFocusableElements(container)
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true })
      } else {
        focusTarget.focus({ preventScroll: true })
      }
    } else {
      focusTarget.focus({ preventScroll: true })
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
        focusTarget.focus({ preventScroll: true })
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

  return (
    <div
      ref={(node) => {
        containerRef.current = node
        if (typeof ref === 'function') {
          ref(node)
        } else if (ref && typeof ref === 'object') {
          ref.current = node
        }
      }}
      style={{ display: 'contents' }}
    >
      {typeof children === 'function' ? children({ ref: containerRef }) : children}
    </div>
  )
}

CFocusTrap.propTypes = {
  active: PropTypes.bool,
  additionalContainer: PropTypes.shape({ current: PropTypes.any }),
  children: PropTypes.oneOfType([PropTypes.element, PropTypes.func, PropTypes.node]),
  focusFirstElement: PropTypes.bool,
  onActivate: PropTypes.func,
  onDeactivate: PropTypes.func,
  ref: PropTypes.any,
  restoreFocus: PropTypes.bool,
}

CFocusTrap.displayName = 'CFocusTrap'
