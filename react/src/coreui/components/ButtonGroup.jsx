import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CButtonGroup component.
 */
export const CButtonGroup = ({
  children,
  className,
  ref,
  size,
  vertical,
  ...rest
}) => {
  return (
    <div
      className={classNames(
        vertical ? 'btn-group-vertical' : 'btn-group',
        {
          [`btn-group-${size}`]: size,
        },
        className,
      )}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CButtonGroup.displayName = 'CButtonGroup'
