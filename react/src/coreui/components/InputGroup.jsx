import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CInputGroup component.
 * Source: vanilla/react_dist/components/CInputGroup.DlUsdHBA.js
 */
export const CInputGroup = ({
  children,
  className,
  ref,
  size,
  ...rest
}) => {
  return (
    <div
      className={classNames('input-group', { [`input-group-${size}`]: size }, className)}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CInputGroup.displayName = 'CInputGroup'
