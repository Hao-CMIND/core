import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CFormFloating component.
 * Source: vanilla/react_dist/components/CFormControlWrapper.pQqvUaIe.js
 */
export const CFormFloating = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      className={classNames('form-floating', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CFormFloating.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CFormFloating.displayName = 'CFormFloating'
