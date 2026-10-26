import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNavbarText component (React 19 ref-as-prop).
 */
export const CNavbarText = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <span
      className={classNames('navbar-text', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </span>
  )
}

CNavbarText.displayName = 'CNavbarText'
