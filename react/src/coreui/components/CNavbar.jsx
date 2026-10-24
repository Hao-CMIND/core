import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { colorPropType } from '../utils/props.js'

/**
 * CNavbar component.
 * Source: vanilla/react_dist/components/CNavbar.3D1InORj.js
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

CNavbar.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  colorScheme: PropTypes.oneOf(['dark', 'light']),
  container: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl', 'fluid']),
  ]),
  expand: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl']),
  ]),
  placement: PropTypes.oneOf(['fixed-top', 'fixed-bottom', 'sticky-top']),
}

CNavbar.displayName = 'CNavbar'
