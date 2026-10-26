import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNavbarBrand component (React 19 ref-as-prop).
 */
export const CNavbarBrand = ({
  as,
  children,
  className,
  ref,
  ...rest
}) => {
  const Component = as ?? (rest.href ? 'a' : 'span')

  return (
    <Component
      className={classNames('navbar-brand', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CNavbarBrand.displayName = 'CNavbarBrand'
