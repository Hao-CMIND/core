import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CAccordionContext } from './Accordion.jsx'

export const CAccordionItemContext = createContext({})

/**
 * CAccordionItem component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
 */
export const CAccordionItem = ({ ref, children, className, id, itemKey, ...rest }) => {
  const generatedId = useId()
  const itemId = id ?? generatedId
  const keyRef = useRef(itemKey ?? itemId)
  const { _activeItemKey, alwaysOpen, setActiveKey } = useContext(CAccordionContext)
  const [visible, setVisible] = useState(_activeItemKey === keyRef.current)

  useEffect(() => {
    if (!alwaysOpen && visible) {
      setActiveKey(keyRef.current)
    }
  }, [visible])

  useEffect(() => {
    setVisible(_activeItemKey === keyRef.current)
  }, [_activeItemKey])

  return (
    <div className={classNames('accordion-item', className)} {...rest} ref={ref}>
      <CAccordionItemContext.Provider value={{ id: itemId, setVisible, visible }}>
        {children}
      </CAccordionItemContext.Provider>
    </div>
  )
}

CAccordionItem.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  itemKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
}

CAccordionItem.displayName = 'CAccordionItem'

export { CAccordionItem as AccordionItem }
export default CAccordionItem
