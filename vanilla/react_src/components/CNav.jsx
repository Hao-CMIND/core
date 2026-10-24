import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

/**
 * CNav component.
 * Source: vanilla/react_dist/components/CNav.CPhn2C_U.js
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

CNav.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  layout: PropTypes.oneOf(['fill', 'justified']),
  role: PropTypes.string,
  variant: PropTypes.oneOf([
    'enclosed',
    'enclosed-pills',
    'pills',
    'tabs',
    'underline',
    'underline-border',
  ]),
}

CNav.displayName = 'CNav'
