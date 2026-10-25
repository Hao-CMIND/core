import React, { useContext, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { COneTimePasswordContext } from './COneTimePassword.jsx'

/**
 * COneTimePasswordInput component.
 * Source: vanilla/react_dist/example/COneTimePasswordInput.C667faOn.js
 */
export const COneTimePasswordInput = ({
  ref,
  autoComplete: propAutoComplete,
  className,
  disabled: propDisabled,
  enterKeyHint: propEnterKeyHint,
  id: propId,
  index: propIndex,
  maxLength: propMaxLength,
  name: propName,
  onFocus: propOnFocus,
  onInput: propOnInput,
  onKeyDown: propOnKeyDown,
  onPaste: propOnPaste,
  placeholder: propPlaceholder,
  readOnly: propReadOnly,
  required: propRequired,
  ...rest
}) => {
  const context = useContext(COneTimePasswordContext)
  const [autoIndex] = useState(() => (context?.getNextIndex ? context.getNextIndex() : 0))
  const index = propIndex ?? autoIndex

  if (!context) {
    return (
      <input
        ref={ref}
        className={classNames('form-otp-control', className)}
        maxLength={propMaxLength ?? 1}
        autoComplete={propAutoComplete ?? 'one-time-code'}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        disabled={propDisabled}
        readOnly={propReadOnly}
        required={propRequired}
        id={propId}
        name={propName}
        placeholder={propPlaceholder}
        onInput={propOnInput}
        onFocus={propOnFocus}
        onKeyDown={propOnKeyDown}
        onPaste={propOnPaste}
        {...rest}
      />
    )
  }

  const {
    values,
    totalCount,
    masked,
    disabled: contextDisabled,
    readOnly: contextReadOnly,
    required: contextRequired,
    invalid,
    valid,
    id: contextId,
    placeholder: contextPlaceholder,
    linear,
    type: inputType,
    ariaLabel,
    handleInput,
    handleFocus,
    handleKeyDown,
    handlePaste,
    registerInputRef,
  } = context

  const val = values[index] || ''
  const isDisabled = propDisabled ?? contextDisabled
  const isReadOnly = propReadOnly ?? contextReadOnly
  const isRequired = propRequired ?? contextRequired
  const inputId = propId || (contextId ? `${contextId}-${index}` : undefined)
  const placeholder =
    propPlaceholder ||
    (Array.isArray(contextPlaceholder) && contextPlaceholder.length > 1
      ? contextPlaceholder[index]
      : contextPlaceholder)
  const tabIndex = !linear || index === 0 || values[index - 1] ? 0 : -1
  const ariaLabelText =
    rest['aria-label'] || (typeof ariaLabel === 'function' ? ariaLabel(index, totalCount) : undefined)
  const inputMode = inputType === 'number' ? 'numeric' : 'text'
  const pattern = inputType === 'number' ? '[0-9]*' : '.*'
  const autoComplete = propAutoComplete ?? (index === 0 ? 'one-time-code' : 'off')
  const maxLength = propMaxLength ?? (index === 0 && !values[0] ? totalCount : 1)
  const enterKeyHint = propEnterKeyHint ?? (index === totalCount - 1 ? 'done' : 'next')

  const setRef = (node) => {
    registerInputRef(index, node)
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref && 'current' in ref) {
      ref.current = node
    }
  }

  return (
    <input
      ref={setRef}
      type={masked ? 'password' : 'text'}
      className={classNames(
        'form-otp-control',
        {
          'is-invalid': invalid,
          'is-valid': valid,
        },
        className
      )}
      id={inputId}
      name={propName}
      placeholder={placeholder}
      value={val}
      tabIndex={tabIndex}
      disabled={isDisabled}
      readOnly={isReadOnly}
      required={isRequired}
      aria-label={ariaLabelText}
      inputMode={inputMode}
      pattern={pattern}
      autoComplete={autoComplete}
      maxLength={maxLength}
      enterKeyHint={enterKeyHint}
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      onInput={(e) => {
        handleInput(index, e)
        propOnInput?.(e)
      }}
      onFocus={(e) => {
        handleFocus(e)
        propOnFocus?.(e)
      }}
      onKeyDown={(e) => {
        handleKeyDown(e)
        propOnKeyDown?.(e)
      }}
      onPaste={(e) => {
        handlePaste(index, e)
        propOnPaste?.(e)
      }}
      {...rest}
    />
  )
}

COneTimePasswordInput.propTypes = {
  autoComplete: PropTypes.string,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  enterKeyHint: PropTypes.string,
  id: PropTypes.string,
  index: PropTypes.number,
  maxLength: PropTypes.number,
  name: PropTypes.string,
  onFocus: PropTypes.func,
  onInput: PropTypes.func,
  onKeyDown: PropTypes.func,
  onPaste: PropTypes.func,
  placeholder: PropTypes.string,
  readOnly: PropTypes.bool,
  required: PropTypes.bool,
}

COneTimePasswordInput.displayName = 'COneTimePasswordInput'
