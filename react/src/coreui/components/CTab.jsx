import React, { useContext } from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CTabsContext } from './CTabs.jsx'

/**
 * CTab component (React 19 ref-as-prop).
 */
export const CTab = ({
  children,
  className,
  disabled,
  itemKey,
  ref,
  ...rest
}) => {
  const { _activeItemKey, id, setActiveItemKey } = useContext(CTabsContext)
  const isSelected = itemKey === _activeItemKey

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      className={classNames(
        'nav-link',
        {
          active: isSelected,
          disabled,
        },
        className
      )}
      id={`${id}${itemKey}-tab`}
      aria-controls={`${id}${itemKey}-tab-pane`}
      aria-selected={isSelected}
      tabIndex={isSelected ? 0 : -1}
      disabled={disabled}
      onClick={() => {
        if (!disabled) setActiveItemKey?.(itemKey)
      }}
      onFocus={() => {
        if (!disabled) setActiveItemKey?.(itemKey)
      }}
      {...rest}
    >
      {children}
    </button>
  )
}

CTab.displayName = 'CTab'
