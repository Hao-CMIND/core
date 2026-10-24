import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CFormText component.
 * Source: vanilla/react_dist/components/CFormControlWrapper.pQqvUaIe.js
 */
export const CFormText = ({
  as: Component = 'div',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames('form-text', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CFormText.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CFormText.displayName = 'CFormText'
