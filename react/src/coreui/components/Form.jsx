import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CForm component.
 * Source: vanilla/react_dist/components/CForm.Cv1urPqK.js
 */
export const CForm = ({
  children,
  className,
  ref,
  validated,
  ...rest
}) => {
  return (
    <form
      className={classNames({ 'was-validated': validated }, className) || undefined}
      {...rest}
      ref={ref}
    >
      {children}
    </form>
  )
}

CForm.displayName = 'CForm'
