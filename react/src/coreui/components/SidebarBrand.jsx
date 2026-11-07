import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CSidebarBrand component.
 * Source: vanilla/react_dist/components/CSidebarHeader.Dk5LvUNO.js
 */
export const CSidebarBrand = ({
  as: Component = 'a',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames('sidebar-brand', className)}
      ref={ref}
      {...rest}
    >
      {children}
    </Component>
  )
}

CSidebarBrand.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CSidebarBrand.displayName = 'CSidebarBrand'

export { CSidebarBrand as SidebarBrand }
export default CSidebarBrand
