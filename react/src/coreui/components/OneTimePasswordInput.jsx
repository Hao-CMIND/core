import { useContext, useLayoutEffect, useRef, useState } from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { COneTimePasswordContext } from './OneTimePassword.jsx'

// value 由父層 context 控制、實際輸入走 onInput，這裡提供空 onChange 避免 React 受控欄位警告
const noop = () => {}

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
  const nodeRef = useRef(null)
  const [index, setIndex] = useState(0)

  // 依 DOM 順序決定位置（取代 dist 以 Children.map 計數 + cloneElement 注入 index；Legacy API 禁用，
  // 渲染期遞增計數器在 StrictMode 雙重呼叫下會跳號）
  useLayoutEffect(() => {
    if (!context) {
      return
    }
    const node = nodeRef.current
    const group = node?.closest('.form-otp')
    if (!group) {
      return
    }
    const controls = group.querySelectorAll('input.form-otp-control')
    const position = Array.prototype.indexOf.call(controls, node)
    if (position !== -1) {
      setIndex(position)
    }
  })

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
  const isDisabled = contextDisabled || propDisabled
  const isReadOnly = contextReadOnly || propReadOnly
  const isRequired = contextRequired || propRequired
  const inputId = propId || (contextId ? `${contextId}-${index}` : undefined)
  const placeholder =
    propPlaceholder ||
    (contextPlaceholder && contextPlaceholder.length > 1
      ? contextPlaceholder[index]
      : contextPlaceholder)
  const tabIndex = !linear || index === 0 || values[index - 1] ? 0 : -1
  const ariaLabelText =
    rest['aria-label'] || ariaLabel(index, totalCount)
  const inputMode = inputType === 'number' ? 'numeric' : 'text'
  const pattern = inputType === 'number' ? '[0-9]*' : '.*'
  const autoComplete = propAutoComplete ?? (index === 0 ? 'one-time-code' : 'off')
  const maxLength = propMaxLength ?? (index === 0 && !values[0] ? totalCount : 1)
  const enterKeyHint = propEnterKeyHint ?? (index === totalCount - 1 ? 'done' : 'next')

  const setRef = (node) => {
    nodeRef.current = node
    registerInputRef(index, node)
  }

  return (
    <input
      autoCapitalize="off"
      autoCorrect="off"
      spellCheck={false}
      {...rest}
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
      onChange={noop}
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
    />
  )
}

COneTimePasswordInput.displayName = 'COneTimePasswordInput'
