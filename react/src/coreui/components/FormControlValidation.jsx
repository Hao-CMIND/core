import PropTypes from 'prop-types'
import { CFormFeedback } from './FormFeedback.jsx'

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

CFormControlValidation.propTypes = {
  describedby: PropTypes.string,
  feedback: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  feedbackValid: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  feedbackInvalid: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  invalid: PropTypes.bool,
  tooltipFeedback: PropTypes.bool,
  valid: PropTypes.bool,
}

CFormControlValidation.displayName = 'CFormControlValidation'

export { CFormControlValidation as FormControlValidation }
export default CFormControlValidation
