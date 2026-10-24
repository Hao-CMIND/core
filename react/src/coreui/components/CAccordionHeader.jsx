import React from 'react'
import classNames from '../utils/classNames.js'
import { CAccordionButton } from './CAccordionButton.jsx'

/**
 * CAccordionHeader component.
 */
export const CAccordionHeader = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('accordion-header', className)}
      {...rest}
    >
      <CAccordionButton>{children}</CAccordionButton>
    </div>
  )
}

CAccordionHeader.displayName = 'CAccordionHeader'
