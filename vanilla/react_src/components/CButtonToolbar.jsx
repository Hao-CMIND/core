import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CButtonToolbar component.
 * Source: vanilla/react_dist/components/CButtonToolbar.OmJmFQvj.js
 */
export const CButtonToolbar = ({
  children,
  className,
  ref,
  role = 'toolbar',
  ...rest
}) => {
  return (
    <div
      className={classNames('btn-toolbar', className)}
      role={role}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CButtonToolbar.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  role: PropTypes.string,
}

CButtonToolbar.displayName = 'CButtonToolbar'
