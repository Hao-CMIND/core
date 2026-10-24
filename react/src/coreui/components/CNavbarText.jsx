import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CNavbarText component.
 * Source: vanilla/react_dist/components/NavbarText.C8Chvz15.js
 */
export const CNavbarText = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <span
      className={classNames('navbar-text', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </span>
  )
}

CNavbarText.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavbarText.displayName = 'CNavbarText'
