import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Header Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardHeader.9e04e9Hu.js
 */
export const CCardHeader = ({
  children,
  as: Component = 'div',
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('card-header', className)} {...rest} ref={ref}>
      {children}
    </Component>
  )
}

CCardHeader.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardHeader.displayName = 'CCardHeader'

export { CCardHeader as CardHeader }
export default CCardHeader
