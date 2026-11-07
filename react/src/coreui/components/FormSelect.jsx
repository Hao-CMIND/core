import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormControlWrapper } from './FormControlWrapper.jsx'

/**
 * CFormSelect component.
 * Source: vanilla/react_dist/components/CFormSelect.DJkqIal0.js
 */
export const CFormSelect = ({
  children,
  className,
  feedback,
  feedbackInvalid,
  feedbackValid,
  floatingClassName,
  floatingLabel,
  htmlSize,
  id,
  invalid,
  label,
  options,
  ref,
  size,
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
      <select
        id={id}
        className={classNames(
          'form-select',
          {
            [`form-select-${size}`]: size,
            'is-invalid': invalid,
            'is-valid': valid,
          },
          className,
        )}
        size={htmlSize}
        {...rest}
        ref={ref}
      >
        {options
          ? options.map((option, index) => {
              if (typeof option === 'string') {
                return (
                  <option key={index} value={option}>
                    {option}
                  </option>
                )
              }
              const { disabled, label: optLabel, selected, value } = option
              return (
                <option
                  key={index}
                  {...(disabled && { disabled })}
                  {...(selected && { selected })}
                  {...(value !== undefined && { value })}
                >
                  {optLabel}
                </option>
              )
            })
          : children}
      </select>
    </CFormControlWrapper>
  )
}

CFormSelect.propTypes = {
  className: PropTypes.string,
  htmlSize: PropTypes.number,
  options: PropTypes.array,
  ...CFormControlWrapper.propTypes,
}

CFormSelect.displayName = 'CFormSelect'

export { CFormSelect as FormSelect }
export default CFormSelect
