import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CPagination component.
 * Source: vanilla/react_dist/components/CPaginationItem.jPbBOX1Q.js
 */
export const CPagination = ({
  align,
  children,
  className,
  ref,
  size,
  ...rest
}) => {
  return (
    <nav ref={ref} {...rest}>
      <ul
        className={classNames(
          'pagination',
          {
            [`justify-content-${align}`]: align,
            [`pagination-${size}`]: size,
          },
          className,
        )}
      >
        {children}
      </ul>
    </nav>
  )
}

CPagination.propTypes = {
  align: PropTypes.oneOf(['start', 'center', 'end']),
  children: PropTypes.node,
  className: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
}

CPagination.displayName = 'CPagination'
