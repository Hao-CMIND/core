import React from 'react'
import { CFormFeedback } from './CFormFeedback.jsx'

/**
 * CFormControlValidation component.
 * Source: vanilla/react_dist/components/CFormControlValidation.DUz18StW.js
 */
export const CFormControlValidation = ({
  describedby,
  feedback,
  feedbackInvalid,
  feedbackValid,
  invalid,
  tooltipFeedback,
  valid,
}) => {
  return (
    <>
      {feedback && (valid || invalid) && (
        <CFormFeedback
          {...(invalid && { id: describedby })}
          invalid={invalid}
          tooltip={tooltipFeedback}
          valid={valid}
        >
          {feedback}
        </CFormFeedback>
      )}
      {feedbackInvalid && (
        <CFormFeedback id={describedby} invalid tooltip={tooltipFeedback}>
          {feedbackInvalid}
        </CFormFeedback>
      )}
      {feedbackValid && (
        <CFormFeedback tooltip={tooltipFeedback} valid>
          {feedbackValid}
        </CFormFeedback>
      )}
    </>
  )
}

CFormControlValidation.displayName = 'CFormControlValidation'
