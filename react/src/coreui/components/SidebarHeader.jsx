import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CSidebarHeader component.
 * Source: vanilla/react_dist/components/CSidebarHeader.Dk5LvUNO.js
 */
export const CSidebarHeader = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      className={classNames('sidebar-header', className)}
      ref={ref}
      {...rest}
    >
      {children}
    </div>
  )
}

CSidebarHeader.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CSidebarHeader.displayName = 'CSidebarHeader'

export { CSidebarHeader as SidebarHeader }
export default CSidebarHeader
