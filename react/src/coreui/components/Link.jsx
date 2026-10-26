import React from 'react'
import classNames from '../utils/classNames.js'

/**
 * CoreUI React Link Component (React 19 ref-as-prop).
 */
export const CLink = ({
  children,
  active,
  as: Component = 'a',
  className,
  disabled,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames(className, { active, disabled })}
      {...(active && { 'aria-current': 'page' })}
      {...(Component === 'a' && disabled && { 'aria-disabled': true, tabIndex: -1 })}
      {...((Component === 'a' || Component === 'button') && {
        onClick: (event) => {
          if (!disabled) {
            rest.onClick?.(event)
          }
        },
      })}
      disabled={disabled}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CLink.displayName = 'CLink'
