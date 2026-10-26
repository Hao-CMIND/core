import React, { useContext } from 'react'
import classNames from '../utils/classNames.js'
import { CCollapse } from './Collapse.jsx'
import { CAccordionItemContext } from './AccordionItem.jsx'

/**
 * CAccordionBody component.
 */
export const CAccordionBody = ({
  children,
  className,
  ref,
  ...rest
}) => {
  const { id, visible } = useContext(CAccordionItemContext)

  return (
    <CCollapse className="accordion-collapse" id={id} visible={visible}>
      <div
        ref={ref}
        className={classNames('accordion-body', className)}
        {...rest}
      >
        {children}
      </div>
    </CCollapse>
  )
}

CAccordionBody.displayName = 'CAccordionBody'
