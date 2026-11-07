import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CTableDataCell component.
 * Source: vanilla/react_dist/components/CTable.UUjUxz3b.js
 */
export const CTableDataCell = ({
  active,
  align,
  children,
  className,
  color,
  ref,
  ...rest
}) => {
  const Component = rest.scope ? 'th' : 'td'

  return (
    <Component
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
    </Component>
  )
}

CTableDataCell.propTypes = {
  active: PropTypes.bool,
  align: PropTypes.oneOf(['bottom', 'middle', 'top']),
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
}

CTableDataCell.displayName = 'CTableDataCell'

export { CTableDataCell as TableDataCell }
export default CTableDataCell
