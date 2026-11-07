import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CoreUI React Callout Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/example/CalloutExample.DFZjIqIW.js
 */
export const CCallout = ({ children, className, color, ref, ...rest }) => {
  return (
    <div
      className={classNames('callout', { [`callout-${color}`]: color }, className)}
      {...rest}
      ref={ref}
    >
      {children}
    </div>
  )
}

CCallout.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
}

CCallout.displayName = 'CCallout'

export { CCallout as Callout }
export default CCallout
