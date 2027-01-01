import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNavbarToggler component (React 19 ref-as-prop).
 */
export const CNavbarToggler = ({
  children,
  className,
  ref,
  type = 'button',
  ...rest
}) => {
  return (
    <button
      type={type}
      className={classNames('navbar-toggler', className)}
      {...rest}
      ref={ref}
    >
      {children ?? <span className="navbar-toggler-icon" />}
    </button>
  )
}

CNavbarToggler.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavbarToggler.displayName = 'CNavbarToggler'

export { CNavbarToggler as NavbarToggler }
export default CNavbarToggler
