import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNav component.
 */
export const CNav = ({
  as: Component = 'ul',
  children,
  className,
  layout,
  ref,
  role = 'navigation',
  variant,
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        'nav',
        variant === 'enclosed-pills' && 'nav-enclosed',
        {
          [`nav-${layout}`]: layout,
          [`nav-${variant}`]: variant,
        },
        className,
      )}
      role={role}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CNav.displayName = 'CNav'
