import { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormControlWrapper } from './FormControlWrapper.jsx'

/**
 * CPasswordInput component.
 * Source: vanilla/react_dist/components/CPasswordInput.BQ9L-0uV.js
 */
export const CPasswordInput = ({
  ariaLabelToggler = 'Toggle password visibility',
  children,
  className,
  delay = false,
  feedback,
  feedbackInvalid,
  feedbackValid,
  floatingClassName,
  floatingLabel,
  id,
  invalid,
  label,
  onChange,
  ref,
  showPassword = false,
  size,
  text,
  tooltipFeedback,
  valid,
  ...rest
}) => {
  const [changeEvent, setChangeEvent] = useState()
  const [isVisible, setIsVisible] = useState(showPassword)
  useEffect(() => {
    const timeout = setTimeout(
      () => changeEvent && onChange && onChange(changeEvent),
      typeof delay === 'number' ? delay : 500,
    )
    return () => clearTimeout(timeout)
  }, [changeEvent])

  useEffect(() => {
    setIsVisible(showPassword)
  }, [showPassword])

  const handleChange = (event) => {
    if (delay) {
      setChangeEvent(event)
    } else {
      onChange?.(event)
    }
  }

  const renderControl = () => (
    <>
      <input
        className={classNames(
          'form-control',
          {
            [`form-control-${size}`]: size,
            'is-invalid': invalid,
            'is-valid': valid,
          },
          className,
        )}
        id={id}
        type={isVisible ? 'text' : 'password'}
        onChange={handleChange}
        {...rest}
        ref={ref}
      >
        {children}
      </input>
      <button
        type="button"
        className="form-password-action"
        data-toggle="password"
        aria-label={ariaLabelToggler}
        aria-pressed={isVisible}
        onClick={() => setIsVisible((prev) => !prev)}
      >
        <span className="form-password-action-icon" />
      </button>
    </>
  )

  return (
    <CFormControlWrapper
      describedby={rest['aria-describedby']}
      feedback={feedback}
      feedbackInvalid={feedbackInvalid}
      feedbackValid={feedbackValid}
      floatingClassName={classNames('form-password', floatingClassName)}
      floatingLabel={floatingLabel}
      id={id}
      invalid={invalid}
      label={label}
      text={text}
      tooltipFeedback={tooltipFeedback}
      valid={valid}
    >
      {floatingLabel ? (
        renderControl()
      ) : (
        <div className="form-password">{renderControl()}</div>
      )}
    </CFormControlWrapper>
  )
}

CPasswordInput.propTypes = {
  ariaLabelToggler: PropTypes.string,
  children: PropTypes.node,
  className: PropTypes.string,
  delay: PropTypes.oneOfType([PropTypes.bool, PropTypes.number]),
  id: PropTypes.string,
  showPassword: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg']),
  ...CFormControlWrapper.propTypes,
}

CPasswordInput.displayName = 'CPasswordInput'

export { CPasswordInput as PasswordInput }
export default CPasswordInput
