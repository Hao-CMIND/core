import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CToastClose } from './ToastClose.jsx'

/**
 * CToastHeader component.
 * Source: vanilla/react_dist/components/CToastHeader.BOpYW5sT.js
 */
export const CToastHeader = ({
  ariaCloseLabel,
  children,
  className,
  closeButton,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('toast-header', className)}
      {...rest}
    >
      {children}
      {closeButton && <CToastClose aria-label={ariaCloseLabel} />}
    </div>
  )
}

CToastHeader.propTypes = {
  ariaCloseLabel: PropTypes.string,
  children: PropTypes.node,
  className: PropTypes.string,
  closeButton: PropTypes.bool,
}

CToastHeader.displayName = 'CToastHeader'

export { CToastHeader as ToastHeader }
export default CToastHeader
