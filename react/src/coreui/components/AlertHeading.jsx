import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CAlertHeading component.
 * Source: vanilla/react_dist/example/AlertAdditionalContentExample.rHsacSi-.js
 */
export const CAlertHeading = ({
  ref,
  as: Component = 'h4',
  children,
  className,
  ...rest
}) => {
  return (
    <Component
      ref={ref}
      className={classNames('alert-heading', className)}
      {...rest}
    >
      {children}
    </Component>
  )
}

CAlertHeading.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CAlertHeading.displayName = 'CAlertHeading'

export { CAlertHeading as AlertHeading }
export default CAlertHeading
