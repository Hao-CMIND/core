import React, { useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { CFormControlWrapper } from './CFormControlWrapper.jsx'

/**
 * CFormInput component.
 * Source: vanilla/react_dist/components/CFormInput.Bblz_U61.js
 */
export const CFormInput = ({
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
  plainText,
  ref,
  size,
  text,
  tooltipFeedback,
  type = 'text',
  valid,
  ...rest
}) => {
  const [changeEvent, setChangeEvent] = useState()

  useEffect(() => {
    const timeout = setTimeout(
      () => changeEvent && onChange && onChange(changeEvent),
      typeof delay === 'number' ? delay : 500,
    )
    return () => clearTimeout(timeout)
  }, [changeEvent, delay, onChange])

  const handleChange = (event) => {
    if (delay) {
      setChangeEvent(event)
    } else {
      onChange?.(event)
    }
  }

  return (
    <CFormControlWrapper
      describedby={rest['aria-describedby']}
      feedback={feedback}
      feedbackInvalid={feedbackInvalid}
      feedbackValid={feedbackValid}
      floatingClassName={floatingClassName}
      floatingLabel={floatingLabel}
      id={id}
      invalid={invalid}
      label={label}
      text={text}
      tooltipFeedback={tooltipFeedback}
      valid={valid}
    >
      <input
        className={classNames(
          plainText ? 'form-control-plaintext' : 'form-control',
          {
            [`form-control-${size}`]: size,
            'form-control-color': type === 'color',
            'is-invalid': invalid,
            'is-valid': valid,
          },
          className,
        )}
        id={id}
        type={type}
        onChange={handleChange}
        {...rest}
        ref={ref}
      >
        {children}
      </input>
    </CFormControlWrapper>
  )
}

CFormInput.propTypes = {
  children: PropTypes.node,
  className: PropTypes.string,
  delay: PropTypes.oneOfType([PropTypes.bool, PropTypes.number]),
  id: PropTypes.string,
  plainText: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg']),
  type: PropTypes.oneOfType([PropTypes.oneOf(['color', 'file', 'text']), PropTypes.string]),
  ...CFormControlWrapper.propTypes,
}

CFormInput.displayName = 'CFormInput'
