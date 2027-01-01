import { useMemo, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { isRTL } from '../utils/isRTL.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { useChipSet } from '../hooks/useChipSet.js'

const resolveChipClassName = (chipClassName, item) => {
  if (chipClassName) {
    if (typeof chipClassName === 'function') {
      const result = chipClassName(item)
      return typeof result === 'string' ? result : undefined
    }
    return chipClassName
  }
}

const normalizeValues = (arr) => [
  ...new Set(arr.map((item) => item.trim()).filter(Boolean)),
]

const extractValuesFromChildren = (children) => {
  const values = []
  // 以陣列展開 children（取代 Children.forEach / isValidElement）
  const list = Array.isArray(children) ? children.flat(Infinity) : [children]
  list.forEach((child) => {
    if (!child || typeof child !== 'object' || !child.props) return
    const { value, children: childContent } = child.props
    const resolved =
      value ?? (typeof childContent === 'string' ? childContent : undefined)
    if (resolved) {
      values.push(resolved)
    }
  })
  return values
}

/**
 * CChipInput component.
 * Source: vanilla/react_dist/components/CChipInput.BCH_8GiD.js
 */
export const CChipInput = ({
  children,
  className,
  chipClassName,
  createOnBlur = true,
  defaultValue = [],
  disabled,
  filter,
  id,
  label,
  maxChips = null,
  name,
  onAdd,
  onChange,
  onInput,
  onRemove,
  onSelect,
  placeholder = '',
  readOnly,
  removable = true,
  selectable,
  selectionMode,
  separator = ',',
  size,
  value,
  ref,
  ...rest
}) => {
  const isControlled = value !== undefined
  const [internalChips, setInternalChips] = useState(() =>
    normalizeValues(
      defaultValue.length > 0 ? defaultValue : extractValuesFromChildren(children)
    )
  )
  const [inputValue, setInputValue] = useState('')
  const inputRef = useRef(null)

  const chipList = useMemo(
    () => normalizeValues(isControlled ? value : internalChips),
    [isControlled, value, internalChips]
  )

  const canAddMore = maxChips === null || chipList.length < maxChips

  const triggerChange = (nextChips) => {
    if (!isControlled) {
      setInternalChips(nextChips)
    }
    onChange?.(nextChips)
  }

  const addChip = (rawVal) => {
    if (disabled || readOnly) return false
    const trimmed = String(rawVal).trim()
    if (!trimmed || chipList.includes(trimmed) || !canAddMore) return false
    const nextChips = [...chipList, trimmed]
    triggerChange(nextChips)
    onAdd?.(trimmed)
    return true
  }

  const removeChip = (val) => {
    if (disabled || readOnly || !chipList.includes(val)) return false
    triggerChange(chipList.filter((item) => item !== val))
    onRemove?.(val)
    inputRef.current?.focus()
    return true
  }

  const {
    rootRef,
    clearSelection,
    getFocusableChips,
    handleKeyDown: chipSetKeyDown,
    renderChipsFromData,
  } = useChipSet({
    ariaRemoveLabel: undefined,
    disabled,
    filter,
    removable: Boolean(removable && !disabled && !readOnly),
    selectable,
    selectionMode,
    restoreFocusOnRemove: false,
    onSelectionChange: onSelect,
    onRemoveChip: (val) => removeChip(val),
  })

  const forkedRef = useForkedRef(ref, rootRef)

  const commitInput = () => {
    if (addChip(inputValue)) {
      setInputValue('')
    }
  }

  const focusLastChip = () => {
    const chips = getFocusableChips()
    chips[chips.length - 1]?.focus()
  }

  const handleInputKeyDown = (event) => {
    switch (event.key) {
      case 'Enter':
        event.preventDefault()
        commitInput()
        break
      case 'Backspace':
      case 'Delete':
        if (inputValue === '') {
          event.preventDefault()
          focusLastChip()
        }
        break
      case 'ArrowLeft':
      case 'ArrowRight': {
        const backKey = isRTL(rootRef.current) ? 'ArrowRight' : 'ArrowLeft'
        if (
          event.key === backKey &&
          event.currentTarget.selectionStart === 0 &&
          event.currentTarget.selectionEnd === 0
        ) {
          event.preventDefault()
          focusLastChip()
        }
        break
      }
      case 'Escape':
        setInputValue('')
        event.currentTarget.blur()
        break
      default:
        break
    }
  }

  const handleInputChange = (val) => {
    if (disabled || readOnly) return
    if (separator && val.includes(separator)) {
      const parts = val.split(separator)
      const itemsToAdd = normalizeValues(parts.slice(0, -1))
      const next = [...chipList]
      for (const item of itemsToAdd) {
        if (maxChips !== null && next.length >= maxChips) break
        if (!next.includes(item)) {
          next.push(item)
          onAdd?.(item)
        }
      }
      if (next.length !== chipList.length) {
        triggerChange(next)
      }
      const remainder = parts[parts.length - 1] || ''
      setInputValue(remainder)
      onInput?.(remainder)
      return
    }
    setInputValue(val)
    onInput?.(val)
  }

  const handlePaste = (event) => {
    if (disabled || readOnly || !separator) return
    const text = event.clipboardData.getData('text')
    if (!text.includes(separator)) return
    event.preventDefault()
    const parts = normalizeValues(text.split(separator))
    const next = [...chipList]
    for (const item of parts) {
      if (maxChips !== null && next.length >= maxChips) break
      if (!next.includes(item)) {
        next.push(item)
        onAdd?.(item)
      }
    }
    if (next.length !== chipList.length) {
      triggerChange(next)
    }
    setInputValue('')
    onInput?.('')
  }

  const handleBlur = (event) => {
    if (createOnBlur) {
      if (event.relatedTarget?.closest('.chip')) return
      commitInput()
    }
  }

  const handleRootKeyDown = (event) => {
    if (event.target !== inputRef.current) {
      const forwardKey = isRTL(rootRef.current) ? 'ArrowLeft' : 'ArrowRight'
      if (event.key === forwardKey) {
        const chips = getFocusableChips()
        if (chips[chips.length - 1]?.contains(event.target)) {
          event.preventDefault()
          inputRef.current?.focus()
          return
        }
      }
      const handled = chipSetKeyDown(event)
      if (!handled && event.key.length === 1) {
        inputRef.current?.focus()
      }
    }
  }

  const handleRootClick = (event) => {
    if (event.target === rootRef.current) {
      inputRef.current?.focus()
    }
  }

  const inputSize = Math.max(placeholder.length, inputValue.length, 1)

  return (
    <div
      className={classNames(
        'chip-input',
        {
          'chip-input-sm': size === 'sm',
          'chip-input-lg': size === 'lg',
          disabled,
        },
        className
      )}
      onClick={handleRootClick}
      onKeyDown={handleRootKeyDown}
      {...rest}
      ref={forkedRef}
    >
      {label && (
        <label className="chip-input-label" htmlFor={id}>
          {label}
        </label>
      )}
      {renderChipsFromData(
        chipList.map((val) => ({
          value: val,
          label: val,
          className: resolveChipClassName(chipClassName, val),
          ariaRemoveLabel: `Remove ${val}`,
        }))
      )}
      <input
        type="text"
        id={id}
        className="chip-input-field"
        disabled={disabled}
        readOnly={Boolean(!disabled && readOnly)}
        placeholder={placeholder}
        size={inputSize}
        value={inputValue}
        onBlur={handleBlur}
        onChange={(e) => handleInputChange(e.target.value)}
        onKeyDown={handleInputKeyDown}
        onPaste={handlePaste}
        onFocus={clearSelection}
        ref={inputRef}
      />
      <input type="hidden" name={name} value={chipList.join(',')} />
    </div>
  )
}

CChipInput.propTypes = {
  children: PropTypes.node,
  chipClassName: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  className: PropTypes.string,
  createOnBlur: PropTypes.bool,
  defaultValue: PropTypes.array,
  disabled: PropTypes.bool,
  filter: PropTypes.bool,
  id: PropTypes.string,
  label: PropTypes.node,
  maxChips: PropTypes.number,
  name: PropTypes.string,
  onAdd: PropTypes.func,
  onChange: PropTypes.func,
  onInput: PropTypes.func,
  onRemove: PropTypes.func,
  onSelect: PropTypes.func,
  placeholder: PropTypes.string,
  readOnly: PropTypes.bool,
  removable: PropTypes.bool,
  selectable: PropTypes.bool,
  selectionMode: PropTypes.oneOf(['single', 'multiple']),
  separator: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  value: PropTypes.array,
}

CChipInput.displayName = 'CChipInput'

export { CChipInput as ChipInput }
export default CChipInput
