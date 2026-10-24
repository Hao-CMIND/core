import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './CLink.jsx'

/**
 * CoreUI React Breadcrumb Item Component (React 19 ref-as-prop).
 */
export const CBreadcrumbItem = ({
  children,
  active,
  as: Component,
  className,
  href,
  ref,
  ...rest
}) => {
  return (
    <li
      className={classNames('breadcrumb-item', { active }, className)}
      {...(active && { 'aria-current': 'page' })}
      {...rest}
      ref={ref}
    >
      {href ? (
        <CLink as={Component} href={href}>
          {children}
        </CLink>
      ) : (
        children
      )}
    </li>
  )
}

CBreadcrumbItem.displayName = 'CBreadcrumbItem'
