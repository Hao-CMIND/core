import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { colorPropType } from '../utils/props.js'

/**
 * CNavbar component (React 19 ref-as-prop).
 */
export const CNavbar = ({
  as: Component = 'nav',
  children,
  className,
  color,
  colorScheme,
  container,
  expand,
  placement,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames(
        'navbar',
        {
          [`bg-${color}`]: color,
          [typeof expand === 'boolean' ? 'navbar-expand' : `navbar-expand-${expand}`]: expand,
        },
        placement,
        className,
      )}
      {...(colorScheme && { 'data-theme': colorScheme })}
      {...rest}
      ref={ref}
    >
      {container ? (
        <div className={typeof container === 'string' ? `container-${container}` : 'container'}>
          {children}
        </div>
      ) : (
        children
      )}
    </Component>
  )
}

CNavbar.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
  color: colorPropType,
  colorScheme: PropTypes.oneOf(['dark', 'light']),
  container: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl', 'fluid']),
  ]),
  expand: PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl'])]),
  placement: PropTypes.oneOf(['fixed-top', 'fixed-bottom', 'sticky-top']),
}

CNavbar.displayName = 'CNavbar'

export { CNavbar as Navbar }
export default CNavbar
