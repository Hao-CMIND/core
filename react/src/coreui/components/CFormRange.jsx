import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormLabel } from './CFormLabel.jsx'

/**
 * CFormRange component.
 * Source: vanilla/react_dist/components/CFormRange.CSo5j7N1.js
 */
export const CFormRange = ({
  className,
  label,
  ref,
  ...rest
}) => {
  return (
    <>
      {label && <CFormLabel htmlFor={rest.id}>{label}</CFormLabel>}
      <input
        type="range"
        className={classNames('form-range', className)}
        {...rest}
        ref={ref}
      />
    </>
  )
}

CFormRange.displayName = 'CFormRange'
