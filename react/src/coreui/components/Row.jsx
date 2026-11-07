import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

const BREAKPOINTS = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs']

/**
 * CoreUI React Row Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CRow.m0iOMMNQ.js
 */
export const CRow = ({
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

    if (typeof val === 'object' && val !== null) {
      if (val.cols) {
        classes.push(`row-cols${infix}-${val.cols}`)
      }
      if (typeof val.gutter === 'number' || typeof val.gutter === 'string') {
        classes.push(`g${infix}-${val.gutter}`)
      }
      if (typeof val.gutterX === 'number' || typeof val.gutterX === 'string') {
        classes.push(`gx${infix}-${val.gutterX}`)
      }
      if (typeof val.gutterY === 'number' || typeof val.gutterY === 'string') {
        classes.push(`gy${infix}-${val.gutterY}`)
      }
    }
  })

  return (
    <div className={classNames('row', classes, className)} {...rest} ref={ref}>
      {children}
    </div>
  )
}

const bpPropType = PropTypes.shape({
  cols: PropTypes.oneOfType([PropTypes.oneOf(['auto']), PropTypes.number, PropTypes.string]),
  gutter: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  gutterX: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  gutterY: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
})

CRow.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  xs: bpPropType,
  sm: bpPropType,
  md: bpPropType,
  lg: bpPropType,
  xl: bpPropType,
  xxl: bpPropType,
}

CRow.displayName = 'CRow'

export { CRow as Row }
export default CRow
