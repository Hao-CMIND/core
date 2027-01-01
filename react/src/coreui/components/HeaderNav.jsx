import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CHeaderNav component.
 * Source: vanilla/react_dist/example/BasicUsageExample.Bsmt8Xg8.js
 */
export const CHeaderNav = ({
  as: Component = 'ul',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames('header-nav', className)}
      role="navigation"
      ref={ref}
      {...rest}
    >
      {children}
    </Component>
  )
}

CHeaderNav.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CHeaderNav.displayName = 'CHeaderNav'

export { CHeaderNav as HeaderNav }
export default CHeaderNav
