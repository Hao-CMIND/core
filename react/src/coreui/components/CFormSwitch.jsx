import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormLabel } from './CFormLabel.jsx'

/**
 * CFormSwitch component.
 * Source: vanilla/react_dist/components/CFormSwitch.D0iXdhDl.js
 */
export const CFormSwitch = ({
  className,
  id,
  invalid,
  label,
  ref,
  reverse,
  size,
  type = 'checkbox',
  valid,
  ...rest
}) => {
  return (
    <div
      className={classNames(
        'form-check form-switch',
        {
          'form-check-reverse': reverse,
          [`form-switch-${size}`]: size,
          'is-invalid': invalid,
          'is-valid': valid,
        },
        className,
      )}
    >
      <input
        type={type}
        className={classNames('form-check-input', {
          'is-invalid': invalid,
          'is-valid': valid,
        })}
        id={id}
        {...rest}
        ref={ref}
      />
      {label && (
        <CFormLabel customClassName="form-check-label" {...(id && { htmlFor: id })}>
          {label}
        </CFormLabel>
      )}
    </div>
  )
}

CFormSwitch.displayName = 'CFormSwitch'
