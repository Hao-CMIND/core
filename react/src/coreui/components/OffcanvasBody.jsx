import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * COffcanvasBody component.
 * Source: vanilla/react_dist/components/COffcanvasTitle.C3AEmuRl.js
 */
export const COffcanvasBody = ({
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <div
      ref={ref}
      className={classNames('offcanvas-body', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

COffcanvasBody.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
}

COffcanvasBody.displayName = 'COffcanvasBody'

export { COffcanvasBody as OffcanvasBody }
export default COffcanvasBody
