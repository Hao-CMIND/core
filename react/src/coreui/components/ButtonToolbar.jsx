import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CButtonToolbar component.
 * Source: vanilla/react_dist/components/CButtonToolbar.OmJmFQvj.js
 */
export const CButtonToolbar = ({
  children,
  className,
  ref,
  role = 'toolbar',
  ...rest
}) => {
  return (
    <div
      className={classNames('btn-toolbar', className)}
      role={role}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CButtonToolbar.displayName = 'CButtonToolbar'
