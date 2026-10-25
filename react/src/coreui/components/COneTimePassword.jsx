import React, { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { CFormControlWrapper } from './CFormControlWrapper.jsx'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { isRTL } from '../utils/isRTL.js'

export const COneTimePasswordContext = createContext(null)

const isValidInput = (val, type) => {
  if (val.length !== 1) return false
  switch (type) {
    case 'number':
      return /^\d$/.test(val)
    default:
      return /^.$/u.test(val)
  }
}

const sanitizeValue = (val, type) => {
  if (val === null || val === undefined) return ''
  const str = String(val)
  switch (type) {
    case 'number':
      return str.replaceAll(/\D/g, '')
    default:
      return str
  }
}

/**
 * COneTimePassword component.
 * Source: vanilla/react_dist/example/COneTimePasswordInput.C667faOn.js
 */
export const COneTimePassword = ({
  ref,
  ariaLabel = (index, total) => `Digit ${index + 1} of ${total}`,
  autoSubmit = false,
  children,
  className,
  defaultValue,
  disabled = false,
  feedback,
  feedbackInvalid,
  feedbackValid,
  floatingClassName,
  floatingLabel,
  id,
  invalid,
  label,
  linear = true,
  masked = false,
  name,
  onChange,
  onComplete,
  placeholder,
  readOnly = false,
  required = false,
  size,
  text,
  tooltipFeedback,
  type = 'number',
  valid,
  value,
  ...rest
}) => {
  const inputRefs = useRef([])
  const hiddenInputRef = useRef(null)
  const inputCounterRef = useRef(0)
  inputCounterRef.current = 0

  const getNextIndex = useCallback(() => {
    const idx = inputCounterRef.current
    inputCounterRef.current += 1
    return idx
  }, [])

  const count = useMemo(() => {
    if (Array.isArray(children)) {
      return children.flat(Infinity).filter(Boolean).length
    }
    return children ? 1 : 0
  }, [children])

  const [values, setValues] = useState(() => {
    const initial = sanitizeValue(value ?? defaultValue ?? '', type)
    return Array.from({ length: count }, (_, i) => initial[i] || '')
  })

  useEffect(() => {
    if (value !== undefined) {
      const sanitized = sanitizeValue(value, type)
      setValues(Array.from({ length: count }, (_, i) => sanitized[i] || ''))
    }
  }, [type, value, count])

  const emitChange = useCallback(
    (newValues) => {
      const str = newValues.join('')
      if (hiddenInputRef.current) {
        hiddenInputRef.current.value = str
      }
      onChange?.(str)
      if (str.length === count) {
        onComplete?.(str)
        if (autoSubmit) {
          const form = hiddenInputRef.current?.closest('form')
          if (form && typeof form.requestSubmit === 'function') {
            form.requestSubmit()
          }
        }
      }
    },
    [autoSubmit, count, onChange, onComplete]
  )

  const fillMultiple = useCallback(
    (startIndex, text) => {
      const newValues = [...values]
      const start = text.length >= count ? 0 : startIndex
      for (let i = 0; i < text.length && start + i < count; i++) {
        newValues[start + i] = text[i]
      }
      setValues(newValues)
      emitChange(newValues)
      const nextIndex = start + text.length
      const nextTarget = nextIndex < count ? inputRefs.current[nextIndex] : inputRefs.current.at(-1)
      nextTarget?.focus()
    },
    [count, emitChange, values]
  )

  const handleInput = useCallback(
    (index, event) => {
      const currentVal = event.currentTarget.value
      if (currentVal.length > 1) {
        const sanitized = sanitizeValue(currentVal, type)
        event.currentTarget.value = values[index] || ''
        if (sanitized) {
          fillMultiple(index, sanitized)
        }
        return
      }
      if (currentVal.length === 1 && !isValidInput(currentVal, type)) {
        return
      }
      const newValues = [...values]
      newValues[index] = currentVal.length === 1 ? currentVal : ''
      setValues(newValues)
      emitChange(newValues)
      if (currentVal.length === 1) {
        getNextActiveElement(inputRefs.current, event.currentTarget, true, false)?.focus()
      }
    },
    [emitChange, fillMultiple, type, values]
  )

  const handleFocus = useCallback(
    (event) => {
      const { target } = event
      if (target.value) {
        setTimeout(() => {
          target.select()
        }, 0)
        return
      }
      if (linear) {
        const emptyInput = inputRefs.current.find((el) => !el?.value)
        if (emptyInput && emptyInput !== target) {
          emptyInput.focus()
        }
      }
    },
    [linear]
  )

  const handleKeyDown = useCallback(
    (event) => {
      const { key, target } = event
      if (key === 'Backspace' && target.value === '') {
        const newValues = [...values]
        const prevElement = getNextActiveElement(inputRefs.current, target, false, false)
        if (prevElement) {
          const prevIndex = inputRefs.current.indexOf(prevElement)
          if (prevIndex !== -1) {
            newValues[prevIndex] = ''
            setValues(newValues)
            emitChange(newValues)
            prevElement.focus()
          }
        }
        return
      }
      if (key === 'ArrowRight') {
        if (linear && target.value === '') {
          return
        }
        const forward = !isRTL(target)
        getNextActiveElement(inputRefs.current, target, forward, false)?.focus()
        return
      }
      if (key === 'ArrowLeft') {
        const forward = isRTL(target)
        getNextActiveElement(inputRefs.current, target, forward, false)?.focus()
      }
    },
    [emitChange, linear, values]
  )

  const handlePaste = useCallback(
    (index, event) => {
      event.preventDefault()
      const text = sanitizeValue(event.clipboardData.getData('text'), type)
      if (text) {
        fillMultiple(index, text)
      }
    },
    [fillMultiple, type]
  )

  const registerInputRef = useCallback((index, node) => {
    inputRefs.current[index] = node
  }, [])

  const contextValue = useMemo(
    () => ({
      values,
      totalCount: count,
      masked,
      disabled,
      readOnly,
      required,
      invalid,
      valid,
      id,
      placeholder,
      linear,
      type,
      ariaLabel,
      handleInput,
      handleFocus,
      handleKeyDown,
      handlePaste,
      registerInputRef,
      getNextIndex,
    }),
    [
      values,
      count,
      masked,
      disabled,
      readOnly,
      required,
      invalid,
      valid,
      id,
      placeholder,
      linear,
      type,
      ariaLabel,
      handleInput,
      handleFocus,
      handleKeyDown,
      handlePaste,
      registerInputRef,
      getNextIndex,
    ]
  )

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
      <div
        ref={ref}
        className={classNames('form-otp', { [`form-otp-${size}`]: size }, className)}
        role="group"
        {...rest}
      >
        <COneTimePasswordContext.Provider value={contextValue}>
          {children}
        </COneTimePasswordContext.Provider>
        <input
          ref={hiddenInputRef}
          type="hidden"
          id={id}
          name={name}
          value={values.join('')}
          disabled={disabled}
        />
      </div>
    </CFormControlWrapper>
  )
}

COneTimePassword.propTypes = {
  ariaLabel: PropTypes.func,
  autoSubmit: PropTypes.bool,
  children: PropTypes.node,
  className: PropTypes.string,
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  disabled: PropTypes.bool,
  id: PropTypes.string,
  linear: PropTypes.bool,
  masked: PropTypes.bool,
  name: PropTypes.string,
  onChange: PropTypes.func,
  onComplete: PropTypes.func,
  placeholder: PropTypes.string,
  readOnly: PropTypes.bool,
  required: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg']),
  type: PropTypes.oneOf(['number', 'text']),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  ...CFormControlWrapper.propTypes,
}

COneTimePassword.displayName = 'COneTimePassword'
