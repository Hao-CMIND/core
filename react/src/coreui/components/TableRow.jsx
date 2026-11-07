import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CTableRow component.
 * Source: vanilla/react_dist/components/CTable.UUjUxz3b.js
 */
export const CTableRow = ({
  active,
  align,
  children,
  className,
  color,
  ref,
  ...rest
}) => {
  return (
    <tr
      className={
        classNames(
          {
            [`align-${align}`]: align,
            'table-active': active,
            [`table-${color}`]: color,
          },
          className
        ) || undefined
      }
      ref={ref}
      {...rest}
    >
      {children}
    </tr>
  )
}

CTableRow.propTypes = {
  active: PropTypes.bool,
  align: PropTypes.oneOf(['bottom', 'middle', 'top']),
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
}

CTableRow.displayName = 'CTableRow'

export { CTableRow as TableRow }
export default CTableRow
