import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CModalContent component.
 * Source: vanilla/react_dist/components/CModalTitle.xKFy34vr.js
 */
export const CModalContent = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('modal-content', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

CModalContent.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CModalContent.displayName = 'CModalContent'

export { CModalContent as ModalContent }
export default CModalContent
