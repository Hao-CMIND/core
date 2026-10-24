import React from 'react'
import PropTypes from 'prop-types'
import { CFormControlValidation } from './CFormControlValidation.jsx'
import { CFormFloating } from './CFormFloating.jsx'
import { CFormLabel } from './CFormLabel.jsx'
import { CFormText } from './CFormText.jsx'

/**
 * CFormControlWrapper component.
 * Source: vanilla/react_dist/components/CFormControlWrapper.pQqvUaIe.js
 */
export const CFormControlWrapper = ({
  children,
  describedby,
  feedback,
  feedbackInvalid,
  feedbackValid,
  floatingClassName,
  floatingLabel,
  id,
  invalid,
  label,
  text,
  tooltipFeedback,
  valid,
}) => {
  const renderValidation = () => (
    <CFormControlValidation
      describedby={describedby}
      feedback={feedback}
      feedbackInvalid={feedbackInvalid}
      feedbackValid={feedbackValid}
      invalid={invalid}
      tooltipFeedback={tooltipFeedback}
      valid={valid}
    />
  )

  if (floatingLabel) {
    return (
      <CFormFloating className={floatingClassName}>
        {children}
        <CFormLabel htmlFor={id}>{label || floatingLabel}</CFormLabel>
        {text && <CFormText id={describedby}>{text}</CFormText>}
        {renderValidation()}
      </CFormFloating>
    )
  }

  return (
    <>
      {label && <CFormLabel htmlFor={id}>{label}</CFormLabel>}
      {children}
      {text && <CFormText id={describedby}>{text}</CFormText>}
      {renderValidation()}
    </>
  )
}

CFormControlWrapper.propTypes = {
  children: PropTypes.node,
  describedby: PropTypes.string,
  feedback: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  feedbackInvalid: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  feedbackValid: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  floatingClassName: PropTypes.string,
  floatingLabel: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  id: PropTypes.string,
  invalid: PropTypes.bool,
  label: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  text: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  tooltipFeedback: PropTypes.bool,
  valid: PropTypes.bool,
}

CFormControlWrapper.displayName = 'CFormControlWrapper'
