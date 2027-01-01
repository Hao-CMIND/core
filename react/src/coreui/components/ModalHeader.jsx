import { useContext } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CCloseButton } from './CloseButton.jsx'
import { CModalContext } from './Modal.jsx'

/**
 * CModalHeader component.
 * Source: vanilla/react_dist/components/CModalTitle.xKFy34vr.js
 */
export const CModalHeader = ({
  ariaCloseLabel,
  children,
  className,
  closeButton = true,
  ref,
  ...rest
}) => {
  const { setVisible } = useContext(CModalContext)

  return (
    <div
      ref={ref}
      className={classNames('modal-header', className)}
      {...rest}
    >
      {children}
      {closeButton && (
        <CCloseButton
          aria-label={ariaCloseLabel}
          onClick={() => setVisible(false)}
        />
      )}
    </div>
  )
}

CModalHeader.propTypes = {
  ariaCloseLabel: PropTypes.string,
  children: PropTypes.node,
  className: PropTypes.string,
  closeButton: PropTypes.bool,
}

CModalHeader.displayName = 'CModalHeader'

export { CModalHeader as ModalHeader }
export default CModalHeader
