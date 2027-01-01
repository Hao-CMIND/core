import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CTableFoot component.
 * Source: vanilla/react_dist/components/CTable.UUjUxz3b.js
 */
export const CTableFoot = ({
  children,
  className,
  color,
  ref,
  ...rest
}) => {
  return (
    <tfoot
      className={classNames({ [`table-${color}`]: color }, className) || undefined}
      ref={ref}
      {...rest}
    >
      {children}
    </tfoot>
  )
}

CTableFoot.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
}

CTableFoot.displayName = 'CTableFoot'

export { CTableFoot as TableFoot }
export default CTableFoot
