import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CNavLink } from './NavLink.jsx'

/**
 * CNavItem component.
 */
export const CNavItem = ({
  as: Component = 'li',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('nav-item', className)} ref={ref}>
      {rest.href || rest.to ? (
        <CNavLink className={className} {...rest}>
          {children}
        </CNavLink>
      ) : (
        children
      )}
    </Component>
  )
}

CNavItem.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavItem.displayName = 'CNavItem'

export { CNavItem as NavItem }
export default CNavItem
