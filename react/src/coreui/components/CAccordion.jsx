import React, { createContext, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

export const CAccordionContext = createContext({})

/**
 * CAccordion component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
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

CAccordion.propTypes = {
  activeItemKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  alwaysOpen: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  flush: PropTypes.bool,
}

CAccordion.displayName = 'CAccordion'
