import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CButtonGroup component.
 * Source: vanilla/react_dist/components/CButtonGroup.B3h49_8d.js
 */
export const CButtonGroup = ({
  children,
  className,
  ref,
  size,
  vertical,
  ...rest
}) => {
  return (
    <div
      className={classNames(
        vertical ? 'btn-group-vertical' : 'btn-group',
        {
          [`btn-group-${size}`]: size,
        },
        className,
      )}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CButtonGroup.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  vertical: PropTypes.bool,
}

CButtonGroup.displayName = 'CButtonGroup'
