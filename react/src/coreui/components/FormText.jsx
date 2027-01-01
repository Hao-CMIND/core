import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'

/**
 * CFormText component.
 * Source: vanilla/react_dist/components/CFormControlWrapper.pQqvUaIe.js
 */
export const CFormText = ({
  as: Component = 'div',
  children,
  className,
  ref,
  ...rest
}) => {
  return (
    <Component
      className={classNames('form-text', className)}
      {...rest}
      ref={ref}
    >
      {children}
    </Component>
  )
}

CFormText.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
  className: PropTypes.string,
}

CFormText.displayName = 'CFormText'

export { CFormText as FormText }
export default CFormText
