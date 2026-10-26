import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormControlWrapper } from './FormControlWrapper.jsx'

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
  // 以 ref 保存最新的 onChange / delay：計時器只在 changeEvent 變動時重設（對齊 dist 的 [w] 依賴），
  // 避免父層每次 render 傳入新的 onChange 造成重複觸發。
  const latestRef = useRef({ onChange, delay })

  useEffect(() => {
    latestRef.current = { onChange, delay }
  })

  useEffect(() => {
    if (!changeEvent) {
      return undefined
    }
    const timeout = setTimeout(
      () => latestRef.current.onChange?.(changeEvent),
      typeof latestRef.current.delay === 'number' ? latestRef.current.delay : 500,
    )
    return () => clearTimeout(timeout)
  }, [changeEvent])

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
  className: PropTypes.string,
  id: PropTypes.string,
  delay: PropTypes.oneOfType([PropTypes.bool, PropTypes.number]),
  plainText: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg']),
  type: PropTypes.oneOfType([PropTypes.oneOf(['color', 'file', 'text']), PropTypes.string]),
  ...CFormControlWrapper.propTypes,
}

CFormInput.displayName = 'CFormInput'
