import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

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

CFormText.displayName = 'CFormText'
