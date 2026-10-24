import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CLink } from './CLink.jsx'

/**
 * CPaginationItem component.
 * Source: vanilla/react_dist/components/CPaginationItem.jPbBOX1Q.js
 */
export const CPaginationItem = ({
  active,
  as,
  children,
  className,
  disabled,
  ref,
  ...rest
}) => {
  const Component = as ?? (active ? 'span' : 'a')

  return (
    <li
      className={classNames('page-item', { active, disabled }, className)}
      {...(active && { 'aria-current': 'page' })}
    >
      {Component === 'a' ? (
        <CLink
          as={Component}
          className="page-link"
          active={active}
          disabled={disabled}
          {...rest}
          ref={ref}
        >
          {children}
        </CLink>
      ) : (
        <Component className="page-link" {...rest} ref={ref}>
          {children}
        </Component>
      )}
    </li>
  )
}

CPaginationItem.propTypes = {
  active: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  disabled: PropTypes.bool,
}

CPaginationItem.displayName = 'CPaginationItem'
