import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CFormFeedback component.
 * Source: vanilla/react_dist/components/CFormControlValidation.DUz18StW.js
 */
export const CFormFeedback = ({
  as: Component = 'div',
  children,
  className,
  invalid,
  ref,
  tooltip,
  valid,
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        {
          [`invalid-${tooltip ? 'tooltip' : 'feedback'}`]: invalid,
          [`valid-${tooltip ? 'tooltip' : 'feedback'}`]: valid,
        },
        className,
      )}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CFormFeedback.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  invalid: PropTypes.bool,
  tooltip: PropTypes.bool,
  valid: PropTypes.bool,
}

CFormFeedback.displayName = 'CFormFeedback'
