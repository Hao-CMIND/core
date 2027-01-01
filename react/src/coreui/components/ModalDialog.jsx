import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CModalDialog component.
 * Source: vanilla/react_dist/components/CModalTitle.xKFy34vr.js
 */
export const CModalDialog = ({
  alignment,
  children,
  className,
  fullscreen,
  ref,
  scrollable,
  size,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames(
        'modal-dialog',
        {
          'modal-dialog-centered': alignment === 'center',
          [typeof fullscreen === 'boolean'
            ? 'modal-fullscreen'
            : `modal-fullscreen-${fullscreen}-down`]: fullscreen,
          'modal-dialog-scrollable': scrollable,
          [`modal-${size}`]: size,
        },
        className
      )}
      {...rest}
    >
      {children}
    </div>
  )
}

CModalDialog.propTypes = {
  alignment: PropTypes.oneOf(['top', 'center']),
  children: PropTypes.node,
  className: PropTypes.string,
  fullscreen: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'xxl']),
  ]),
  scrollable: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg', 'xl']),
}

CModalDialog.displayName = 'CModalDialog'

export { CModalDialog as ModalDialog }
export default CModalDialog
