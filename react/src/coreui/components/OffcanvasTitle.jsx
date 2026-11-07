import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * COffcanvasTitle component.
 * Source: vanilla/react_dist/components/COffcanvasTitle.C3AEmuRl.js
 */
export const COffcanvasTitle = ({
  as: Component = 'h5',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      ref={ref}
      className={classNames('offcanvas-title', className)}
      {...rest}
    >
      {children}
    </Component>
  )
}

COffcanvasTitle.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

COffcanvasTitle.displayName = 'COffcanvasTitle'

export { COffcanvasTitle as OffcanvasTitle }
export default COffcanvasTitle
