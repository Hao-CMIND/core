import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNavbarText component (React 19 ref-as-prop).
 */
export const CNavbarText = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <span
      className={classNames('navbar-text', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </span>
  )
}

CNavbarText.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavbarText.displayName = 'CNavbarText'

export { CNavbarText as NavbarText }
export default CNavbarText
