import React, { createContext, useId, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

export const CTabsContext = createContext({})

/**
 * CTabs component.
 * Source: vanilla/react_dist/components/CTabs.Bo_m8KSL.js
 */
export const CTabs = ({
  activeItemKey,
  children,
  className,
  defaultActiveItemKey,
  onChange,
  ref,
  ...rest
}) => {
  const generatedId = useId()
  const isControlled = activeItemKey !== undefined
  const [uncontrolledKey, setUncontrolledKey] = useState(() =>
    isControlled ? undefined : defaultActiveItemKey
  )

  const currentActiveKey = isControlled ? activeItemKey : uncontrolledKey

  const setActiveItemKey = (key) => {
    if (!isControlled) {
      setUncontrolledKey(key)
    }
    onChange?.(key)
  }

  return (
    <CTabsContext.Provider
      value={{
        _activeItemKey: currentActiveKey,
        id: generatedId,
        setActiveItemKey,
      }}
    >
      <div ref={ref} className={classNames('tabs', className)} {...rest}>
        {children}
      </div>
    </CTabsContext.Provider>
  )
}

CTabs.propTypes = {
  activeItemKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  children: PropTypes.node,
  className: PropTypes.string,
  defaultActiveItemKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  onChange: PropTypes.func,
}

CTabs.displayName = 'CTabs'
