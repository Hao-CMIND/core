import React, { createContext, useState } from 'react'
import classNames from '../utils/classNames.js'

export const CAccordionContext = createContext({})

/**
 * CAccordion component.
 */
export const CAccordion = ({
  activeItemKey,
  alwaysOpen = false,
  children,
  className,
  flush,
  ref,
  ...rest
}) => {
  const [activeKey, setActiveKey] = useState(activeItemKey)

  return (
    <div
      ref={ref}
      className={classNames(
        'accordion',
        {
          'accordion-flush': flush,
        },
        className
      )}
      {...rest}
    >
      <CAccordionContext.Provider
        value={{
          _activeItemKey: activeKey,
          alwaysOpen,
          setActiveKey,
        }}
      >
        {children}
      </CAccordionContext.Provider>
    </div>
  )
}

CAccordion.displayName = 'CAccordion'
