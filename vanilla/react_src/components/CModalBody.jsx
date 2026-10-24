import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CModalBody component.
 * Source: vanilla/react_dist/components/CModalTitle.xKFy34vr.js
 */
export const CModalBody = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('modal-body', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

CModalBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CModalBody.displayName = 'CModalBody'
