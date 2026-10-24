import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CTabContent component.
 * Source: vanilla/react_dist/components/CTabContent.DJopzIvh.js
 */
export const CTabContent = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('tab-content', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

CTabContent.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CTabContent.displayName = 'CTabContent'
