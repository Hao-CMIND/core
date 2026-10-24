import React, {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import classNames from '../utils/classNames.js'
import { CAccordionContext } from './CAccordion.jsx'

export const CAccordionItemContext = createContext({})

/**
 * CAccordionItem component.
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

CAccordionItem.displayName = 'CAccordionItem'
