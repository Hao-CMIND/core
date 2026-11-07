import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CTableHead component.
 * Source: vanilla/react_dist/components/CTable.UUjUxz3b.js
 */
export const CTableHead = ({
  children,
  className,
  color,
  ref,
  ...rest
}) => {
  return (
    <thead
      className={classNames({ [`table-${color}`]: color }, className) || undefined}
      ref={ref}
      {...rest}
    >
      {children}
    </thead>
  )
}

CTableHead.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
}

CTableHead.displayName = 'CTableHead'

export { CTableHead as TableHead }
export default CTableHead
