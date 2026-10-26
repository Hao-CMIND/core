import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Badge Component (React 19 ref-as-prop).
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

CBadge.displayName = 'CBadge'
