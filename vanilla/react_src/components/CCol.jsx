import React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'

const BREAKPOINTS = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs']

/**
 * CoreUI React Column Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCol.D2AwrMh4.js
 */
export const CCol = ({
  children,
  className,
  lg,
  md,
  ref,
  sm,
  xl,
  xs,
  xxl,
  ...rest
}) => {
  const classes = []
  const breakpoints = { xs, sm, md, lg, xl, xxl }

  BREAKPOINTS.forEach((bp) => {
    const val = breakpoints[bp]
    const infix = bp === 'xs' ? '' : `-${bp}`

    if (typeof val === 'number' || typeof val === 'string') {
      classes.push(`col${infix}-${val}`)
    } else if (typeof val === 'boolean') {
      classes.push(`col${infix}`)
    } else if (val && typeof val === 'object') {
      if (typeof val.span === 'number' || typeof val.span === 'string') {
        classes.push(`col${infix}-${val.span}`)
      } else if (typeof val.span === 'boolean') {
        classes.push(`col${infix}`)
      }
      if (typeof val.order === 'number' || typeof val.order === 'string') {
        classes.push(`order${infix}-${val.order}`)
      }
      if (typeof val.offset === 'number') {
        classes.push(`offset${infix}-${val.offset}`)
      }
    }
  })

  return (
    <div className={classNames(classes.length > 0 ? classes : 'col', className)} {...rest} ref={ref}>
      {children}
    </div>
  )
}

const columnPropType = PropTypes.oneOfType([
  PropTypes.bool,
  PropTypes.number,
  PropTypes.string,
  PropTypes.oneOf(['auto']),
])

const bpPropType = PropTypes.oneOfType([
  columnPropType,
  PropTypes.shape({
    offset: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    order: PropTypes.oneOfType([PropTypes.oneOf(['first', 'last']), PropTypes.number, PropTypes.string]),
    span: columnPropType,
  }),
])

CCol.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  lg: bpPropType,
  md: bpPropType,
  sm: bpPropType,
  xl: bpPropType,
  xs: bpPropType,
  xxl: bpPropType,
}

CCol.displayName = 'CCol'
