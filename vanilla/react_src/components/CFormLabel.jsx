import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CFormLabel component.
 * Source: vanilla/react_dist/components/CFormLabel.CaqS_b_Q.js
 */
export const CFormLabel = ({
  children,
  className,
  customClassName,
  ref,
  ...rest
}) => {
  return (
    <label
      className={customClassName ?? classNames('form-label', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </label>
  )
}

CFormLabel.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  customClassName: PropTypes.string,
}

CFormLabel.displayName = 'CFormLabel'
