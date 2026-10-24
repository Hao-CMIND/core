import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CTabsContext } from './CTabs.jsx'

/**
 * CTab component.
 * Source: vanilla/react_dist/components/CTabs.Bo_m8KSL.js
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

CTab.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  itemKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
}

CTab.displayName = 'CTab'
