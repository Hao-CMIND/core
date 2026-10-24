import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CCollapse } from './CCollapse.jsx'
import { CAccordionItemContext } from './CAccordionItem.jsx'

/**
 * CAccordionBody component.
 * Source: vanilla/react_dist/components/CAccordionItem.CgzF7bcc.js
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

CAccordionBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CAccordionBody.displayName = 'CAccordionBody'
