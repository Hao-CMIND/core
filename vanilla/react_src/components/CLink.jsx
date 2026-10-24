import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CoreUI React Link Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CLink.DJUg0-ei.js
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

CLink.propTypes = {
  active: PropTypes.bool,
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  disabled: PropTypes.bool,
}

CLink.displayName = 'CLink'
