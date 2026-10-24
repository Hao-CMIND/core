import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import {
  colorPropType,
  gradientColorPropType,
  roundedPropType,
  textColorPropType,
} from '../utils/props.js'

/**
 * CoreUI React Badge Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CBadge.ZXIumMHH.js
 */
export const CBadge = ({
  children,
  as: Component = 'span',
  className,
  color,
  position,
  ref,
  shape,
  size,
  textBgColor,
  textColor,
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        'badge',
        {
          [`bg-${color}`]: color,
          'position-absolute translate-middle': position,
          'top-0': position?.includes('top'),
          'top-100': position?.includes('bottom'),
          'start-100': position?.includes('end'),
          'start-0': position?.includes('start'),
          [`badge-${size}`]: size,
          [`text-${textColor}`]: textColor,
          [`text-bg-${textBgColor}`]: textBgColor,
        },
        shape,
        className,
      )}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CBadge.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  color: PropTypes.oneOfType([colorPropType, gradientColorPropType]),
  position: PropTypes.oneOf(['top-start', 'top-end', 'bottom-end', 'bottom-start']),
  shape: roundedPropType,
  size: PropTypes.oneOf(['sm']),
  textBgColor: colorPropType,
  textColor: textColorPropType,
}

CBadge.displayName = 'CBadge'
