import React from 'react'
import { classNames } from '@/coreui/utils/classNames.js'

const BREAKPOINTS = ['xxl', 'xl', 'lg', 'md', 'sm', 'fluid']

/**
 * CoreUI React Container Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CContainer.CP0wWYZw.js
 */
export const CContainer = ({
  children,
  className,
  fluid,
  lg,
  md,
  ref,
  sm,
  xl,
  xxl,
  ...rest
}) => {
  const classes = []
  const breakpoints = { sm, md, lg, xl, xxl, fluid }

  BREAKPOINTS.forEach((bp) => {
    if (breakpoints[bp]) {
      classes.push(`container-${bp}`)
    }
  })

  return (
    <div
      className={classNames(classes.length > 0 ? classes : 'container', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CContainer.displayName = 'CContainer'
