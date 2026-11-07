import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CoreUI React Card Title Component (React 19 ref-as-prop).
 * Source: vanilla/react_dist/components/CCardTitle.DUwzvs_P.js
 */
export const CCardTitle = ({
  children,
  as: Component = 'h5',
  className,
  ref,
  ...rest
}) => {
  return (
    <Component className={classNames('card-title', className)} {...rest} ref={ref}>
      {children}
    </Component>
  )
}

CCardTitle.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CCardTitle.displayName = 'CCardTitle'

export { CCardTitle as CardTitle }
export default CCardTitle
