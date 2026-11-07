import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CTableBody component.
 * Source: vanilla/react_dist/components/CTable.UUjUxz3b.js
 */
export const CTableBody = ({
  children,
  className,
  color,
  ref,
  ...rest
}) => {
  return (
    <tbody
      className={classNames({ [`table-${color}`]: color }, className) || undefined}
      ref={ref}
      {...rest}
    >
      {children}
    </tbody>
  )
}

CTableBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
}

CTableBody.displayName = 'CTableBody'

export { CTableBody as TableBody }
export default CTableBody
