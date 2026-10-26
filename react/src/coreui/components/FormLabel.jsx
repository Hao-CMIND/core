import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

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

CFormLabel.displayName = 'CFormLabel'
