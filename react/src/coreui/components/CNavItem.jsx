import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CNavLink } from './CNavLink.jsx'

/**
 * CNavItem component.
 * Source: vanilla/react_dist/components/CNavItem.CKW98Jbl.js
 */
export const CNavItem = ({
  as: Component = 'li',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('nav-item', className)} ref={ref}>
      {rest.href || rest.to ? (
        <CNavLink className={className} {...rest}>
          {children}
        </CNavLink>
      ) : (
        children
      )}
    </Component>
  )
}

CNavItem.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavItem.displayName = 'CNavItem'
