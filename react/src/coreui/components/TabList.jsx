import React, { useRef } from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CTabList component (React 19 ref-as-prop).
 */
export const CTabList = ({
  children,
  className,
  layout,
  ref,
  variant,
  ...rest
}) => {
  const listRef = useRef(null)
  const forkedRef = useForkedRef(ref, listRef)

  const handleKeyDown = (e) => {
    if (
      listRef.current !== null &&
      (e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowRight' ||
        e.key === 'Home' ||
        e.key === 'End')
    ) {
      e.preventDefault()
      const currentTarget = e.target
      const items = Array.from(
        listRef.current.querySelectorAll(
          '.nav-link:not(.disabled):not(:disabled)'
        )
      )
      let nextElement
      if (e.key === 'Home' || e.key === 'End') {
        nextElement = e.key === 'End' ? items.at(-1) : items[0]
      } else {
        nextElement = getNextActiveElement(
          items,
          currentTarget,
          e.key === 'ArrowDown' || e.key === 'ArrowRight',
          true
        )
      }
      nextElement?.focus({ preventScroll: true })
    }
  }

  return (
    <div
      ref={forkedRef}
      className={classNames(
        'nav',
        variant === 'enclosed-pills' && 'nav-enclosed',
        {
          [`nav-${layout}`]: layout,
          [`nav-${variant}`]: variant,
        },
        className
      )}
      role="tablist"
      onKeyDown={handleKeyDown}
      {...rest}
    >
      {children}
    </div>
  )
}

CTabList.displayName = 'CTabList'
