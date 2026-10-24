import React, {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CAccordionContext } from './CAccordion.jsx'

export const CAccordionItemContext = createContext({})

/**
 * CAccordionItem component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
 */
export const CAccordionItem = ({
  children,
  className,
  id: propId,
  itemKey,
  ref,
  ...rest
}) => {
  const generatedId = useId()
  const id = propId ?? generatedId
  const keyRef = useRef(itemKey ?? id)

  const {
    _activeItemKey,
    alwaysOpen,
    setActiveKey,
  } = useContext(CAccordionContext)

  const [visible, setVisible] = useState(_activeItemKey === keyRef.current)

  useEffect(() => {
    if (!alwaysOpen && visible) {
      setActiveKey?.(keyRef.current)
    }
  }, [alwaysOpen, visible, setActiveKey])

  useEffect(() => {
    setVisible(_activeItemKey === keyRef.current)
  }, [_activeItemKey])

  return (
    <div
      ref={ref}
      className={classNames('accordion-item', className)}
      {...rest}
    >
      <CAccordionItemContext.Provider
        value={{
          id,
          setVisible,
          visible,
        }}
      >
        {children}
      </CAccordionItemContext.Provider>
    </div>
  )
}

CAccordionItem.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  id: PropTypes.string,
  itemKey: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
}

CAccordionItem.displayName = 'CAccordionItem'
