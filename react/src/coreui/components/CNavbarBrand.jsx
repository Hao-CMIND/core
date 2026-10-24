import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CNavbarBrand component.
 * Source: vanilla/react_dist/components/CNavbarBrand.B8rFtILx.js
 */
export const CNavbarBrand = ({
  as,
  children,
  className,
  ref,
  ...rest
}) => {
  const Component = as ?? (rest.href ? 'a' : 'span')

  return (
    <Component
      className={classNames('navbar-brand', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CNavbarBrand.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavbarBrand.displayName = 'CNavbarBrand'
