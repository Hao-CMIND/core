import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CSidebarFooter component.
 * Source: vanilla/react_dist/components/CSidebarFooter.BP7uK1IN.js
 */
export const CSidebarFooter = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      className={classNames('sidebar-footer', className)}
      ref={ref}
      {...rest}
    >
      {children}
    </div>
  )
}

CSidebarFooter.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CSidebarFooter.displayName = 'CSidebarFooter'

export { CSidebarFooter as SidebarFooter }
export default CSidebarFooter
