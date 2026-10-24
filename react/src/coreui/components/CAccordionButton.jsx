import React, { useContext } from 'react'
import classNames from '../utils/classNames.js'
import { CAccordionItemContext } from './CAccordionItem.jsx'

/**
 * CAccordionButton component.
 */
export const CAccordionButton = ({
  children,
  className,
  ref,
  ...rest
}) => {
  const { id, setVisible, visible } = useContext(CAccordionItemContext)

  return (
    <button
      ref={ref}
      type="button"
      className={classNames(
        'accordion-button',
        {
          collapsed: !visible,
        },
        className
      )}
      aria-controls={id}
      aria-expanded={visible}
      onClick={() => setVisible?.(!visible)}
      {...rest}
    >
      {children}
    </button>
  )
}

CAccordionButton.displayName = 'CAccordionButton'
