import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormLabel } from './FormLabel.jsx'

/**
 * CFormSwitch component.
 * Source: vanilla/react_dist/components/CFormSwitch.D0iXdhDl.js
 */
export const CFormSwitch = ({
  className,
  id,
  invalid,
  label,
  ref,
  reverse,
  size,
  type = 'checkbox',
  valid,
  ...rest
}) => {
  return (
    <div
      className={classNames(
        'form-check form-switch',
        {
          'form-check-reverse': reverse,
          [`form-switch-${size}`]: size,
          'is-invalid': invalid,
          'is-valid': valid,
        },
        className,
      )}
    >
      <input
        type={type}
        className={classNames('form-check-input', {
          'is-invalid': invalid,
          'is-valid': valid,
        })}
        id={id}
        {...rest}
        ref={ref}
      />
      {label && (
        <CFormLabel customClassName="form-check-label" {...(id && { htmlFor: id })}>
          {label}
        </CFormLabel>
      )}
    </div>
  )
}

CFormSwitch.propTypes = {
  className: PropTypes.string,
  id: PropTypes.string,
  invalid: PropTypes.bool,
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  reverse: PropTypes.bool,
  size: PropTypes.oneOf(['lg', 'xl']),
  type: PropTypes.oneOf(['checkbox', 'radio']),
  valid: PropTypes.bool,
}

CFormSwitch.displayName = 'CFormSwitch'

export { CFormSwitch as FormSwitch }
export default CFormSwitch
