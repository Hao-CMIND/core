import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CNavLink } from './CNavLink.jsx'

/**
 * CNavItem component.
 */
export const CNavItem = ({
  as: Component = 'li',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('nav-item', className)} ref={ref}>
      {rest.href || rest.to ? (
        <CNavLink className={className} {...rest}>
          {children}
        </CNavLink>
      ) : (
        children
      )}
    </Component>
  )
}

CNavItem.displayName = 'CNavItem'
