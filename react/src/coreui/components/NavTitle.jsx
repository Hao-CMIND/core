import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CNavTitle component (React 19 ref-as-prop).
 */
export const CNavTitle = ({
  as: Component = 'li',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('nav-title', className)} {...rest} ref={ref}>
      {children}
    </Component>
  )
}

CNavTitle.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CNavTitle.displayName = 'CNavTitle'

export { CNavTitle as NavTitle }
export default CNavTitle
