import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CAccordionButton } from './CAccordionButton.jsx'

/**
 * CAccordionHeader component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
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

CAccordionHeader.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CAccordionHeader.displayName = 'CAccordionHeader'
