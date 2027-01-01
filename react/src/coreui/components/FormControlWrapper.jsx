import PropTypes from 'prop-types'
import { CFormControlValidation } from './FormControlValidation.jsx'
import { CFormFloating } from './FormFloating.jsx'
import { CFormLabel } from './FormLabel.jsx'
import { CFormText } from './FormText.jsx'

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
  floatingClassName: PropTypes.string,
  floatingLabel: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  label: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  text: PropTypes.oneOfType([PropTypes.node, PropTypes.string]),
  ...CFormControlValidation.propTypes,
}

CFormControlWrapper.displayName = 'CFormControlWrapper'

export { CFormControlWrapper as FormControlWrapper }
export default CFormControlWrapper
