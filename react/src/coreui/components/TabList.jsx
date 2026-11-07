import { useRef } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

/**
 * CTabList component.
 * Source: vanilla/react_dist/components/CTabs.Bo_m8KSL.js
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

CTabList.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  layout: PropTypes.oneOf(['fill', 'justified']),
  variant: PropTypes.oneOf([
    'enclosed',
    'enclosed-pills',
    'pills',
    'tabs',
    'underline',
    'underline-border',
  ]),
}

CTabList.displayName = 'CTabList'

export { CTabList as TabList }
export default CTabList
