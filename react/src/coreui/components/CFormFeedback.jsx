import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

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

CFormFeedback.displayName = 'CFormFeedback'
