import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CNavbarToggler component.
 * Source: vanilla/react_dist/components/CNavbarToggler.B75P1iEU.js
 */
export const CNavbarToggler = ({
  children,
  className,
  ref,
  type = 'button',
  ...rest
}) => {
  return (
    <button
      type={type}
      className={classNames('navbar-toggler', className)}
      {...rest}
      ref={ref}
    >
      {children ?? <span className="navbar-toggler-icon" />}
    </button>
  )
}

CNavbarToggler.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  type: PropTypes.string,
}

CNavbarToggler.displayName = 'CNavbarToggler'
