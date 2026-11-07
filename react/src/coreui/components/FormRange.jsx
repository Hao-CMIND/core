import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormLabel } from './FormLabel.jsx'

/**
 * CFormRange component.
 * Source: vanilla/react_dist/components/CFormRange.CSo5j7N1.js
 */
export const CFormRange = ({
  className,
  label,
  ref,
  ...rest
}) => {
  return (
    <>
      {label && <CFormLabel htmlFor={rest.id}>{label}</CFormLabel>}
      <input
        type="range"
        className={classNames('form-range', className)}
        {...rest}
        ref={ref}
      />
    </>
  )
}

CFormRange.propTypes = {
  className: PropTypes.string,
  label: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
}

CFormRange.displayName = 'CFormRange'

export { CFormRange as FormRange }
export default CFormRange
