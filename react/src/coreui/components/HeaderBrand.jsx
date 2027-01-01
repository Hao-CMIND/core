import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CHeaderBrand component.
 * Source: vanilla/react_dist/example/BasicUsageExample.Bsmt8Xg8.js
 */
export const CHeaderBrand = ({
  as: Component = 'a',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames('header-brand', className)}
      ref={ref}
      {...rest}
    >
      {children}
    </Component>
  )
}

CHeaderBrand.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CHeaderBrand.displayName = 'CHeaderBrand'

export { CHeaderBrand as HeaderBrand }
export default CHeaderBrand
