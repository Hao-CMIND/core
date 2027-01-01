import { createContext, useId, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

export const CTabsContext = createContext({})

/**
 * CTabs component.
 * Source: vanilla/react_dist/components/CTabs.Bo_m8KSL.js
 */
export const CTabs = ({
  ref,
  children,
  activeItemKey,
  className,
  defaultActiveItemKey,
  onChange,
}) => {
  const id = useId()
  const isControlled = activeItemKey !== undefined
  const [_activeItemKey, setActiveItemKey] = useState(() =>
    isControlled ? undefined : defaultActiveItemKey
  )
  const currentActiveItemKey = isControlled ? activeItemKey : _activeItemKey

  return (
    <CTabsContext.Provider
      value={{
        _activeItemKey: currentActiveItemKey,
        setActiveItemKey: (key) => {
          if (!isControlled) {
            setActiveItemKey(key)
          }
          onChange?.(key)
        },
        id,
      }}
    >
      <div className={classNames('tabs', className)} ref={ref}>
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

export { CTabs as Tabs }
export default CTabs
