import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNavbarNav component (React 19 ref-as-prop).
 */
export const CNavbarNav = ({
  as: Component = 'ul',
  children,
  className,
  ref,
  role = 'navigation',
  ...rest
}) => {
  return (
    <Component
      className={classNames('navbar-nav', className)}
      role={role}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CNavbarNav.displayName = 'CNavbarNav'
