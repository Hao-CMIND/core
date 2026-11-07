import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CModalFooter component.
 * Source: vanilla/react_dist/components/CModalFooter.CdoKtxCb.js
 */
export const CModalFooter = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('modal-footer', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

CModalFooter.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

CModalFooter.displayName = 'CModalFooter'

export { CModalFooter as ModalFooter }
export default CModalFooter
