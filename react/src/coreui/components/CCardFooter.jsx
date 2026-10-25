import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Footer Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardFooter.bCG_SH8F.js
 */
export const CCardFooter = ({ children, className, ref, ...rest }) => {
  return (
    <div className={classNames('card-footer', className)} {...rest} ref={ref}>
      {children}
    </div>
  )
}

CCardFooter.displayName = 'CCardFooter'
