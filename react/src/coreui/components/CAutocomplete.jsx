import React, {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { usePopper } from '../hooks/usePopper.js'
import { useForkedRef } from '../hooks/useForkedRef.js'
import { CConditionalPortal } from './CConditionalPortal.jsx'
import { CFormControlWrapper } from './CFormControlWrapper.jsx'
import {
  CAutocompleteOptions,
  getOptionLabel,
  isOptionDisabled,
} from './CAutocompleteOptions.jsx'

const filterOptions = (items, query) => {
  const result = []
  items.forEach((item) => {
    if (typeof item !== 'string' && 'options' in item && Array.isArray(item.options)) {
      const filteredSub = filterOptions(item.options, query)
      if (filteredSub.length > 0) {
        result.push({ ...item, options: filteredSub })
      }
    } else if (
      getOptionLabel(item).toLowerCase().includes(query.toLowerCase())
    ) {
      result.push(item)
    }
  })
  return result
}

const flattenOptions = (items) => {
  const result = []
  for (const item of items) {
    if (typeof item !== 'string' && 'options' in item && Array.isArray(item.options)) {
      result.push(...item.options)
    } else {
      result.push(item)
    }
  }
  return result
}

const markDisabled = (items, disabled = false) =>
  (Array.isArray(items) ? items : []).map((item) => {
    if (typeof item === 'string') {
      return disabled ? { label: item, value: item, disabled: true } : item
    }
    const isDis = disabled || Boolean(item.disabled)
    const updated = isDis ? { ...item, disabled: true } : item
    return Array.isArray(item.options)
      ? { ...updated, options: markDisabled(item.options, isDis) }
      : updated
  })

const isExternalSearch = (search) =>
  (typeof search === 'string' && search === 'external') ||
  (typeof search === 'object' && search.external === true)

const isGlobalSearch = (search) =>
  (typeof search === 'string' && search === 'global') ||
  (typeof search === 'object' && search.global === true)

const findOptionByLabel = (label, items) => {
  for (const item of items) {
    if (typeof item !== 'string' && 'options' in item && Array.isArray(item.options)) {
      const found = findOptionByLabel(label, item.options)
      if (found) return found
    }
    if (getOptionLabel(item).toLowerCase() === label.toLowerCase()) {
      return item
    }
  }
  return null
}

const findOptionByValue = (val, items) => {
  for (const item of items) {
    if (typeof item !== 'string' && 'options' in item && Array.isArray(item.options)) {
      const found = findOptionByValue(val, item.options)
      if (found) return found
    }
    if (typeof item !== 'string' && 'value' in item && item.value === val) {
      return item
    }
  }
  return null
}

/**
 * CAutocomplete component.
 * Source: vanilla/react_dist/components/CAutocomplete.DNP9MIEs.js
 */
export const CAutocomplete = ({
  allowOnlyDefinedOptions = false,
  ariaCleanerLabel = 'Clear selection',
  ariaIndicatorLabel = 'Toggle visibility of options menu',
  className,
  cleaner = false,
  clearSearchOnSelect = true,
  container,
  disabled,
  feedback,
  feedbackInvalid,
  feedbackValid,
  highlightOptionsOnSearch,
  indicator = true,
  invalid,
  label,
  loading = false,
  name,
  onChange,
  onHide,
  onInput,
  onShow,
  options = [],
  optionsMaxHeight = 'auto',
  optionsTemplate,
  optionsGroupsTemplate,
  placeholder,
  portal = false,
  readOnly,
  required,
  resetSelectionOnOptionsChange = false,
  search = 'global',
  searchNoResultsLabel = 'No results found',
  showHints = true,
  size,
  text,
  tooltipFeedback,
  valid,
  value,
  virtualScroller,
  visible = false,
  visibleItems = 10,
  ref,
  ...rest
}) => {
  const rootRef = useRef(null)
  const inputRef = useRef(null)
  const hintRef = useRef(null)
  const inputGroupRef = useRef(null)
  const dropdownRef = useRef(null)
  const forkedRef = useForkedRef(ref, rootRef)
  const generatedId = useId()

  const [isOpen, setIsOpen] = useState(Boolean(visible))
  const [query, setQuery] = useState('')
  const [selectedOption, setSelectedOption] = useState(null)

  const { initPopper, destroyPopper } = usePopper()

  const normalizedOptions = useMemo(
    () => markDisabled(options, disabled),
    [options, disabled]
  )

  const filteredOptions = useMemo(() => {
    if (isExternalSearch(search) || query === '') {
      return normalizedOptions
    }
    return filterOptions(normalizedOptions, query)
  }, [normalizedOptions, query, search])

  const matchedHintOption = useMemo(() => {
    if (!showHints || query === '') return null
    const flat = flattenOptions(filteredOptions)
    return (
      flat.find(
        (opt) =>
          !isOptionDisabled(opt) &&
          getOptionLabel(opt).toLowerCase().startsWith(query.toLowerCase())
      ) ?? null
    )
  }, [showHints, query, filteredOptions])

  useEffect(() => {
    if (value !== undefined) {
      const found =
        findOptionByValue(value, normalizedOptions) ??
        findOptionByLabel(String(value), normalizedOptions)
      setSelectedOption(found ?? (allowOnlyDefinedOptions ? null : value))
      if (inputRef.current) {
        inputRef.current.value = found ? getOptionLabel(found) : value ? String(value) : ''
      }
    }
  }, [value, normalizedOptions, allowOnlyDefinedOptions])

  useEffect(() => {
    if (resetSelectionOnOptionsChange) {
      setSelectedOption(null)
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }
  }, [options, resetSelectionOnOptionsChange])

  const handleGlobalMouseUp = useCallback(
    (event) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target) &&
        (!dropdownRef.current || !dropdownRef.current.contains(event.target))
      ) {
        closeMenu()
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const handleGlobalKeyUp = useCallback(
    (event) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target) &&
        (!dropdownRef.current || !dropdownRef.current.contains(event.target))
      ) {
        closeMenu()
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )

  const openMenu = useCallback(() => {
    if (disabled || readOnly || isOpen) return
    if (!isExternalSearch(search) && filteredOptions.length === 0 && searchNoResultsLabel === false) {
      return
    }

    if (portal && dropdownRef.current && inputGroupRef.current) {
      dropdownRef.current.style.minWidth = `${inputGroupRef.current.offsetWidth}px`
    }

    setIsOpen(true)
    onShow?.()
    window.addEventListener('mouseup', handleGlobalMouseUp)
    window.addEventListener('keyup', handleGlobalKeyUp)

    if (inputGroupRef.current && dropdownRef.current) {
      setTimeout(() => {
        initPopper(inputGroupRef.current, dropdownRef.current, {
          placement: 'bottom-start',
          modifiers: [
            { name: 'preventOverflow', options: { boundary: 'clippingParents' } },
            { name: 'offset', options: { offset: [0, 2] } },
          ],
        })
      }, 1)
    }
    inputRef.current?.focus()
  }, [
    disabled,
    readOnly,
    isOpen,
    search,
    filteredOptions.length,
    searchNoResultsLabel,
    portal,
    onShow,
    handleGlobalMouseUp,
    handleGlobalKeyUp,
    initPopper,
  ])

  const closeMenu = useCallback(() => {
    setIsOpen(false)
    onHide?.()
    window.removeEventListener('mouseup', handleGlobalMouseUp)
    window.removeEventListener('keyup', handleGlobalKeyUp)
    destroyPopper()
    inputRef.current?.focus()
  }, [onHide, handleGlobalMouseUp, handleGlobalKeyUp, destroyPopper])

  useEffect(() => {
    if (visible === true) {
      openMenu()
    } else if (visible === false) {
      closeMenu()
    }
  }, [visible, openMenu, closeMenu])

  useEffect(() => {
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp)
      window.removeEventListener('keyup', handleGlobalKeyUp)
      destroyPopper()
    }
  }, [handleGlobalMouseUp, handleGlobalKeyUp, destroyPopper])

  const handleSelect = (opt) => {
    if (inputRef.current) {
      inputRef.current.value = opt ? getOptionLabel(opt) : ''
    }
    if (clearSearchOnSelect) {
      setQuery('')
      onInput?.('')
    } else {
      setQuery('')
    }
    setSelectedOption(opt ?? null)
    onChange?.(opt ?? null)
  }

  const handleOptionClick = (opt) => {
    handleSelect(opt)
    closeMenu()
  }

  const clearSelection = () => {
    handleSelect(null)
    setQuery('')
    onInput?.('')
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  const handleInputChange = (event) => {
    const val = event.target.value
    setQuery(val)
    onInput?.(val)
    if (selectedOption !== null) {
      onChange?.(null)
      setSelectedOption(null)
    }
    if (!isOpen) {
      openMenu()
    }
  }

  const handleInputBlur = (event) => {
    const val = event.target.value
    if (val.length === 0) return
    const lower = val.toLowerCase()
    const matches = flattenOptions(normalizedOptions).filter(
      (opt) => !isOptionDisabled(opt) && getOptionLabel(opt).toLowerCase() === lower
    )
    if (matches.length === 1) {
      handleSelect(matches[0])
      return
    }
    if (allowOnlyDefinedOptions) {
      clearSelection()
      return
    }
    setQuery('')
    onChange?.(val)
  }

  const handleInputKeyDown = (event) => {
    if (event.key === 'Escape') {
      closeMenu()
      return
    }
    if (
      (event.key === 'Down' || event.key === 'ArrowDown') &&
      inputRef.current?.value.length === inputRef.current?.selectionStart
    ) {
      event.preventDefault()
      openMenu()
      const firstOpt = dropdownRef.current?.querySelector(
        '.autocomplete-option:not(.disabled)'
      )
      firstOpt?.focus()
      return
    }
    if (showHints && matchedHintOption && event.key === 'Tab') {
      event.preventDefault()
      handleSelect(matchedHintOption)
      closeMenu()
      return
    }
    if (event.key === 'Enter') {
      const val = event.target.value
      const found = findOptionByLabel(val, filteredOptions)
      if (found && !isOptionDisabled(found)) {
        handleSelect(found)
      } else if (!allowOnlyDefinedOptions) {
        handleSelect(val)
      }
      closeMenu()
      return
    }
    if (event.key === 'Backspace' || event.key === 'Delete') {
      if (selectedOption !== null) {
        setSelectedOption(null)
        onChange?.(null)
      }
    }
  }

  const handleRootKeyDown = (event) => {
    if (
      isGlobalSearch(search) &&
      inputRef.current &&
      (event.key.length === 1 ||
        event.key === 'Backspace' ||
        event.key === 'Delete')
    ) {
      inputRef.current.focus()
    }
  }

  const inputId = rest.id || `autocomplete-${generatedId}`

  return (
    <CFormControlWrapper
      describedby={rest['aria-describedby']}
      feedback={feedback}
      feedbackInvalid={feedbackInvalid}
      feedbackValid={feedbackValid}
      id={inputId}
      invalid={invalid}
      label={label}
      text={text}
      tooltipFeedback={tooltipFeedback}
      valid={valid}
    >
      <div
        className={classNames(
          'autocomplete',
          {
            [`autocomplete-${size}`]: size,
            disabled,
            'is-invalid': invalid,
            'is-valid': valid,
            show: isOpen,
          },
          className
        )}
        onKeyDown={handleRootKeyDown}
        ref={forkedRef}
      >
        <div
          className="autocomplete-input-group"
          onClick={openMenu}
          ref={inputGroupRef}
        >
          {showHints && query !== '' && (
            <input
              className="autocomplete-input autocomplete-input-hint"
              autoComplete="off"
              readOnly
              tabIndex={-1}
              aria-hidden="true"
              value={
                matchedHintOption
                  ? `${query}${getOptionLabel(matchedHintOption).slice(query.length)}`
                  : ''
              }
              ref={hintRef}
            />
          )}
          <input
            type="text"
            className="autocomplete-input"
            disabled={disabled}
            id={inputId}
            name={name}
            onBlur={handleInputBlur}
            onChange={handleInputChange}
            onKeyDown={handleInputKeyDown}
            placeholder={placeholder}
            autoComplete="off"
            required={required}
            aria-autocomplete="list"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls={`autocomplete-listbox-${generatedId}`}
            {...(portal && {
              'aria-owns': `autocomplete-listbox-${generatedId}`,
            })}
            readOnly={readOnly}
            role="combobox"
            ref={inputRef}
          />
          {(cleaner || indicator) && (
            <div className="autocomplete-buttons">
              {!disabled && !readOnly && cleaner && selectedOption && (
                <button
                  type="button"
                  className="autocomplete-cleaner"
                  aria-label={ariaCleanerLabel}
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    clearSelection()
                  }}
                />
              )}
              {indicator && (
                <button
                  type="button"
                  className="autocomplete-indicator"
                  aria-label={ariaIndicatorLabel}
                  disabled={
                    !(searchNoResultsLabel || filteredOptions.length > 0) &&
                    isExternalSearch(search)
                  }
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    if (isOpen) {
                      closeMenu()
                    } else {
                      openMenu()
                    }
                  }}
                />
              )}
            </div>
          )}
        </div>
        <CConditionalPortal container={container} portal={portal}>
          <div
            className={classNames('autocomplete-dropdown', {
              show: portal && isOpen,
            })}
            id={`autocomplete-listbox-${generatedId}`}
            role="listbox"
            aria-labelledby={inputId}
            ref={dropdownRef}
          >
            <CAutocompleteOptions
              highlightOptionsOnSearch={highlightOptionsOnSearch}
              loading={loading}
              onOptionClick={handleOptionClick}
              options={filteredOptions}
              optionsMaxHeight={optionsMaxHeight}
              optionsTemplate={optionsTemplate}
              optionsGroupsTemplate={optionsGroupsTemplate}
              searchNoResultsLabel={searchNoResultsLabel}
              searchValue={query}
              selected={selectedOption}
              virtualScroller={virtualScroller}
              visibleItems={visibleItems}
            />
          </div>
        </CConditionalPortal>
      </div>
    </CFormControlWrapper>
  )
}

CAutocomplete.propTypes = {
  allowOnlyDefinedOptions: PropTypes.bool,
  ariaCleanerLabel: PropTypes.string,
  ariaIndicatorLabel: PropTypes.string,
  className: PropTypes.string,
  clearSearchOnSelect: PropTypes.bool,
  cleaner: PropTypes.bool,
  container: PropTypes.any,
  disabled: PropTypes.bool,
  feedback: PropTypes.node,
  feedbackInvalid: PropTypes.node,
  feedbackValid: PropTypes.node,
  highlightOptionsOnSearch: PropTypes.bool,
  indicator: PropTypes.bool,
  invalid: PropTypes.bool,
  label: PropTypes.node,
  loading: PropTypes.bool,
  name: PropTypes.string,
  onChange: PropTypes.func,
  onHide: PropTypes.func,
  onInput: PropTypes.func,
  onShow: PropTypes.func,
  options: PropTypes.array.isRequired,
  optionsMaxHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  optionsTemplate: PropTypes.func,
  optionsGroupsTemplate: PropTypes.func,
  placeholder: PropTypes.string,
  portal: PropTypes.bool,
  readOnly: PropTypes.bool,
  required: PropTypes.bool,
  resetSelectionOnOptionsChange: PropTypes.bool,
  search: PropTypes.oneOfType([
    PropTypes.oneOf(['external', 'global']),
    PropTypes.shape({
      external: PropTypes.bool.isRequired,
      global: PropTypes.bool.isRequired,
    }),
  ]),
  searchNoResultsLabel: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node,
  ]),
  showHints: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg']),
  text: PropTypes.node,
  tooltipFeedback: PropTypes.bool,
  valid: PropTypes.bool,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  virtualScroller: PropTypes.bool,
  visible: PropTypes.bool,
  visibleItems: PropTypes.number,
}

CAutocomplete.displayName = 'CAutocomplete'
