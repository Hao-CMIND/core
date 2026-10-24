import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CInputGroup component.
 * Source: vanilla/react_dist/components/CInputGroup.DlUsdHBA.js
 */
export const CInputGroup = ({
  children,
  className,
  ref,
  size,
  ...rest
}) => {
  return (
    <div
      className={classNames('input-group', { [`input-group-${size}`]: size }, className)}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CInputGroup.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
}

CInputGroup.displayName = 'CInputGroup'
