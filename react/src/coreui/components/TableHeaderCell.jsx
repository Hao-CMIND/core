import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CTableHeaderCell component.
 * Source: vanilla/react_dist/components/CTable.UUjUxz3b.js
 */
export const CTableHeaderCell = ({
  children,
  className,
  color,
  ref,
  ...rest
}) => {
  return (
    <th
      className={classNames({ [`table-${color}`]: color }, className) || undefined}
      ref={ref}
      {...rest}
    >
      {children}
    </th>
  )
}

CTableHeaderCell.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
}

CTableHeaderCell.displayName = 'CTableHeaderCell'

export { CTableHeaderCell as TableHeaderCell }
export default CTableHeaderCell
