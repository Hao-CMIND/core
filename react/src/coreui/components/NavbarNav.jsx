import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNavbarNav component (React 19 ref-as-prop).
 */
export const CNavbarNav = ({
  as: Component = 'ul',
  children,
  className,
  ref,
  role = 'navigation',
  ...rest
}) => {
  return (
    <Component
      className={classNames('navbar-nav', className)}
      role={role}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CNavbarNav.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavbarNav.displayName = 'CNavbarNav'

export { CNavbarNav as NavbarNav }
export default CNavbarNav
