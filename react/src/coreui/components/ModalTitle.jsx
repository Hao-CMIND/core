import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CModalTitle component.
 * Source: vanilla/react_dist/components/CModalTitle.xKFy34vr.js
 */
export const CModalTitle = ({
  as: Component = 'h5',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      ref={ref}
      className={classNames('modal-title', className)}
      {...rest}
    >
      {children}
    </Component>
  )
}

CModalTitle.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CModalTitle.displayName = 'CModalTitle'

export { CModalTitle as ModalTitle }
export default CModalTitle
