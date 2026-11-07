import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNav component.
 */
export const CNav = ({
  as: Component = 'ul',
  children,
  className,
  layout,
  ref,
  role = 'navigation',
  variant,
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        'nav',
        variant === 'enclosed-pills' && 'nav-enclosed',
        {
          [`nav-${layout}`]: layout,
          [`nav-${variant}`]: variant,
        },
        className,
      )}
      role={role}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CNav.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  layout: PropTypes.oneOf(['fill', 'justified']),
  variant: PropTypes.oneOf(['enclosed', 'enclosed-pills', 'pills', 'tabs', 'underline', 'underline-border']),
}

CNav.displayName = 'CNav'

export { CNav as Nav }
export default CNav
