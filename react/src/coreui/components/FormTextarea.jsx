import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormControlWrapper } from './FormControlWrapper.jsx'

/**
 * CFormTextarea component.
 * Source: vanilla/react_dist/components/CFormTextarea.Cl-lReS4.js
 */
export const CFormTextarea = ({
  children,
  className,
  feedback,
  feedbackInvalid,
  feedbackValid,
  floatingClassName,
  floatingLabel,
  id,
  invalid,
  label,
  plainText,
  ref,
  text,
  tooltipFeedback,
  valid,
  ...rest
}) => {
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
      <textarea
        className={classNames(
          plainText ? 'form-control-plaintext' : 'form-control',
          {
            'is-invalid': invalid,
            'is-valid': valid,
          },
          className,
        )}
        id={id}
        {...rest}
        ref={ref}
      >
        {children}
      </textarea>
    </CFormControlWrapper>
  )
}

CFormTextarea.propTypes = {
  className: PropTypes.string,
  id: PropTypes.string,
  plainText: PropTypes.bool,
  ...CFormControlWrapper.propTypes,
}

CFormTextarea.displayName = 'CFormTextarea'

export { CFormTextarea as FormTextarea }
export default CFormTextarea
