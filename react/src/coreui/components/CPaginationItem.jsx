import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { CLink } from './CLink.jsx'

/**
 * CPaginationItem component.
 * 遵循純 React 19 規範（Ref-as-a-prop，移除 PropTypes）
 */
export const CPaginationItem = ({
  active,
  as,
  children,
  className,
  disabled,
  ref,
  ...rest
}) => {
  const Component = as ?? (active ? 'span' : 'a')

  return (
    <li
      className={classNames('page-item', { active, disabled }, className)}
      {...(active && { 'aria-current': 'page' })}
    >
      {Component === 'a' ? (
        <CLink
          as={Component}
          className="page-link"
          active={active}
          disabled={disabled}
          {...rest}
          ref={ref}
        >
          {children}
        </CLink>
      ) : (
        <Component className="page-link" {...rest} ref={ref}>
          {children}
        </Component>
      )}
    </li>
  )
}

CPaginationItem.displayName = 'CPaginationItem'
