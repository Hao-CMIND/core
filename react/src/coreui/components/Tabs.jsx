import React, { createContext, useEffect, useId, useState } from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

export const CTabsContext = createContext({})

/**
 * CTabs component (React 19 ref-as-prop).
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
  const isControlled = activeItemKey !== undefined && onChange !== undefined
  const [uncontrolledKey, setUncontrolledKey] = useState(
    () => activeItemKey ?? defaultActiveItemKey
  )

  useEffect(() => {
    if (activeItemKey !== undefined) {
      setUncontrolledKey(activeItemKey)
    }
  }, [activeItemKey])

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

CTabs.displayName = 'CTabs'
