import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CTabContent component (React 19 ref-as-prop).
 */
export const CTabContent = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('tab-content', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

CTabContent.displayName = 'CTabContent'
