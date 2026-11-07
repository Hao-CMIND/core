import { createContext, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

export const CAccordionContext = createContext({})

/**
 * CAccordion component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
 */
export const CAccordion = ({
  ref,
  children,
  activeItemKey,
  alwaysOpen = false,
  className,
  flush,
  ...rest
}) => {
  const [_activeItemKey, setActiveKey] = useState(activeItemKey)

  return (
    <div
      className={classNames('accordion', { 'accordion-flush': flush }, className)}
      {...rest}
      ref={ref}
    >
      <CAccordionContext.Provider value={{ _activeItemKey, alwaysOpen, setActiveKey }}>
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

export { CAccordion as Accordion }
export default CAccordion
