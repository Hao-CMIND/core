import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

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

CContainer.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  fluid: PropTypes.bool,
  lg: PropTypes.bool,
  md: PropTypes.bool,
  sm: PropTypes.bool,
  xl: PropTypes.bool,
  xxl: PropTypes.bool,
}

CContainer.displayName = 'CContainer'
