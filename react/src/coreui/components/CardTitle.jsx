import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Title Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardTitle.DUwzvs_P.js
 */
export const CCardTitle = ({
  children,
  as: Component = 'h5',
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('card-title', className)} {...rest} ref={ref}>
      {children}
    </Component>
  )
}

CCardTitle.displayName = 'CCardTitle'
