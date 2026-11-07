import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * COffcanvasHeader component.
 * Source: vanilla/react_dist/components/COffcanvasTitle.C3AEmuRl.js
 */
export const COffcanvasHeader = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('offcanvas-header', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

COffcanvasHeader.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

COffcanvasHeader.displayName = 'COffcanvasHeader'

export { COffcanvasHeader as OffcanvasHeader }
export default COffcanvasHeader
