import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CFormControlValidation } from './CFormControlValidation.jsx'
import { CFormLabel } from './CFormLabel.jsx'

/**
 * CFormCheck component.
 * Source: vanilla/react_dist/components/CFormCheck.B43BdzDe.js
 */
export const CFormCheck = ({
  button,
  className,
  feedback,
  feedbackInvalid,
  feedbackValid,
  floatingLabel,
  hitArea,
  id,
  indeterminate,
  inline,
  invalid,
  label,
  ref,
  reverse,
  tooltipFeedback,
  type = 'checkbox',
  valid,
  ...rest
}) => {
  const inputRef = useRef(null)
  const forkedRef = useForkedRef(ref, inputRef)

  useEffect(() => {
    if (inputRef.current && indeterminate !== undefined) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  const renderInput = () => (
    <input
      type={type}
      className={classNames(button ? 'btn-check' : 'form-check-input', {
        'is-invalid': invalid,
        'is-valid': valid,
        'me-2': hitArea,
      })}
      id={id}
      {...rest}
      ref={forkedRef}
    />
  )

  const renderValidation = () => (
    <CFormControlValidation
      describedby={rest['aria-describedby']}
      feedback={feedback}
      feedbackInvalid={feedbackInvalid}
      feedbackValid={feedbackValid}
      floatingLabel={floatingLabel}
      invalid={invalid}
      tooltipFeedback={tooltipFeedback}
      valid={valid}
    />
  )

  const renderLabel = () => (
    <CFormLabel
      customClassName={classNames(
        button
          ? classNames(
              'btn',
              button.variant ? `btn-${button.variant}-${button.color}` : `btn-${button.color}`,
              {
                [`btn-${button.size}`]: button.size,
              },
              `${button.shape}`,
            )
          : 'form-check-label',
      )}
      {...(id && { htmlFor: id })}
    >
      {label}
    </CFormLabel>
  )

  if (button) {
    return (
      <>
        {renderInput()}
        {label && renderLabel()}
        {renderValidation()}
      </>
    )
  }

  if (label) {
    if (hitArea === 'full') {
      return (
        <>
          {renderInput()}
          <CFormLabel
            customClassName={classNames('form-check-label stretched-link', className)}
            {...(id && { htmlFor: id })}
          >
            {label}
          </CFormLabel>
          {renderValidation()}
        </>
      )
    }

    return (
      <div
        className={classNames(
          'form-check',
          {
            'form-check-inline': inline,
            'form-check-reverse': reverse,
            'is-invalid': invalid,
            'is-valid': valid,
          },
          className,
        )}
      >
        {renderInput()}
        {renderLabel()}
        {renderValidation()}
      </div>
    )
  }

  return renderInput()
}

CFormCheck.propTypes = {
  button: PropTypes.object,
  className: PropTypes.string,
  hitArea: PropTypes.oneOf(['full']),
  id: PropTypes.string,
  indeterminate: PropTypes.bool,
  inline: PropTypes.bool,
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  reverse: PropTypes.bool,
  type: PropTypes.oneOf(['checkbox', 'radio']),
  ...CFormControlValidation.propTypes,
}

CFormCheck.displayName = 'CFormCheck'
