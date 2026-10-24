import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNavbar component (React 19 ref-as-prop).
 */
export const CNavbar = ({
  as: Component = 'nav',
  children,
  className,
  color,
  colorScheme,
  container,
  expand,
  placement,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        'navbar',
        {
          [`bg-${color}`]: color,
          [typeof expand === 'boolean' ? 'navbar-expand' : `navbar-expand-${expand}`]: expand,
        },
        placement,
        className,
      )}
      {...(colorScheme && { 'data-coreui-theme': colorScheme })}
      {...rest}
      ref={ref}
    >
      {container ? (
        <div className={typeof container === 'string' ? `container-${container}` : 'container'}>
          {children}
        </div>
      ) : (
        children
      )}
    </Component>
  )
}

CNavbar.displayName = 'CNavbar'
