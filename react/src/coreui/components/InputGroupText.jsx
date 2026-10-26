import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CInputGroupText component.
 * Source: vanilla/react_dist/components/CInputGroupText.BjQiM7Z3.js
 */
export const CInputGroupText = ({
  as: Component = 'span',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames('input-group-text', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CInputGroupText.displayName = 'CInputGroupText'
