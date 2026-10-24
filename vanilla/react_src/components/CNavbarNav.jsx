import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CNavbarNav component.
 * Source: vanilla/react_dist/components/CNavbarNav.V9Rbvzuj.js
 */
export const CNavbarNav = ({
  as: Component = 'ul',
  children,
  className,
  ref,
  role = 'navigation',
  ...rest
}) => {
  return (
    <Component
      className={classNames('navbar-nav', className)}
      role={role}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CNavbarNav.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  role: PropTypes.string,
}

CNavbarNav.displayName = 'CNavbarNav'
