import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Breadcrumb Component (React 19 ref-as-prop).
 */
export const CBreadcrumb = ({ children, className, ref, ...rest }) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className={classNames('breadcrumb', className)} {...rest} ref={ref}>
        {children}
      </ol>
    </nav>
  )
}

CBreadcrumb.displayName = 'CBreadcrumb'
