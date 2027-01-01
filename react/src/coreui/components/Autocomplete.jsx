import {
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
import { isRTL } from '../utils/isRTL.js'
import { CConditionalPortal } from './ConditionalPortal.jsx'
import { CFormControlWrapper } from './FormControlWrapper.jsx'
import {
  CAutocompleteOptions,
  getOptionLabel,
  isOptionDisabled,
} from './AutocompleteOptions.jsx'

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
  highlightOptionsOnSearch = false,
  id,
  indicator,
  invalid,
  label,
  loading,
  name,
  onChange,
  onHide,
  onInput,
  onShow,
  options,
  optionsMaxHeight = 'auto',
  optionsTemplate,
  optionsGroupsTemplate,
  placeholder,
  portal = false,
  readOnly,
  required,
  resetSelectionOnOptionsChange = false,
  search,
  searchNoResultsLabel = false,
  showHints = false,
  size,
  text,
  tooltipFeedback,
  valid,
  value,
  virtualScroller,
  visible,
  visibleItems = 10,
  ref,
  ...rest
}) => {
  const rootRef = useRef(null)
  const forkedRef = useForkedRef(ref, rootRef)
  const dropdownRef = useRef(null)
  const inputGroupRef = useRef(null)
  const inputRef = useRef(null)
  const hintRef = useRef(null)
  const generatedId = useId()

  const { initPopper, destroyPopper } = usePopper()

  const [isOpen, setIsOpen] = useState(visible)
  const [hintOption, setHintOption] = useState()
  const [query, setQuery] = useState('')
  const [selectedOption, setSelectedOption] = useState(null)

  const normalizedOptions = useMemo(() => markDisabled(options), [options])

  const filteredOptions = useMemo(
    () =>
      isExternalSearch(search)
        ? normalizedOptions
        : filterOptions(normalizedOptions, query),
    [normalizedOptions, query, search]
  )

  // dist 依賴為 [rootRef.current]
  const popperOptions = useMemo(
    () => ({
      placement: isRTL(rootRef.current) ? 'bottom-end' : 'bottom-start',
      modifiers: [
        { name: 'preventOverflow', options: { boundary: 'clippingParents' } },
        { name: 'offset', options: { offset: [0, 2] } },
      ],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rootRef.current]
  )

  useEffect(() => {
    if (resetSelectionOnOptionsChange) {
      clearInput()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedOptions])

  useEffect(() => {
    if (value && typeof value === 'string') {
      selectOption(value)
      return
    }
    if (value && typeof value === 'number') {
      const found = findOptionByValue(value, normalizedOptions)
      if (found) selectOption(found)
      return
    }
    const preSelected = flattenOptions(filteredOptions).find(
      (opt) => typeof opt !== 'string' && opt.selected === true
    )
    if (preSelected) selectOption(preSelected)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedOptions, value])

  useEffect(() => {
    if (!showHints) return
    const hint =
      query.length > 0
        ? filteredOptions.find(
            (opt) =>
              !isOptionDisabled(opt) &&
              getOptionLabel(opt).toLowerCase().startsWith(query.toLowerCase())
          )
        : undefined
    setHintOption(hint)
  }, [filteredOptions, query, showHints])

  useEffect(() => {
    if (
      !searchNoResultsLabel &&
      query.length > 0 &&
      filteredOptions.length === 0 &&
      isOpen
    ) {
      closeMenu()
      return
    }
    if (query.length > 0 && filteredOptions.length > 0 && !isOpen) {
      openMenu()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredOptions])

  useEffect(() => {
    if (visible === true) {
      openMenu()
    } else if (visible === false) {
      closeMenu()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  const clearInput = () => {
    if (inputRef.current) inputRef.current.value = ''
    setQuery('')
    setSelectedOption(null)
    onChange?.(null)
  }

  const updateQuery = (val) => {
    onInput?.(val)
    setQuery(val)
  }

  const selectOption = (opt) => {
    if (inputRef.current) {
      inputRef.current.value = opt ? getOptionLabel(opt) : ''
    }
    if (clearSearchOnSelect) {
      updateQuery('')
    } else {
      setHintOption('')
    }
    setSelectedOption(opt ?? null)
    onChange?.(opt ?? null)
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

  const handleInputBlur = (event) => {
    const val = event.target.value
    if (val.length === 0) return
    const lower = val.toLowerCase()
    const matches = flattenOptions(normalizedOptions).filter(
      (opt) => !isOptionDisabled(opt) && getOptionLabel(opt).toLowerCase() === lower
    )
    if (matches.length === 1) {
      selectOption(matches[0])
      return
    }
    if (allowOnlyDefinedOptions) {
      clearInput()
      return
    }
    setHintOption(undefined)
    onChange?.(val)
  }

  const handleInputChange = (event) => {
    updateQuery(event.target.value)
    if (selectedOption !== null) {
      onChange?.(null)
      setSelectedOption(null)
    }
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
      const firstOpt = event.target.parentElement?.parentElement?.querySelectorAll(
        '.autocomplete-option:not(.disabled)'
      )[0]
      if (firstOpt) firstOpt.focus()
      return
    }
    if (showHints && hintOption && event.key === 'Tab') {
      event.preventDefault()
      selectOption(hintOption)
      closeMenu()
      return
    }
    if (event.key === 'Enter') {
      const target = event.target
      const found = findOptionByLabel(target.value, filteredOptions)
      if (found && !isOptionDisabled(found)) {
        selectOption(found)
      } else if (!allowOnlyDefinedOptions) {
        selectOption(target.value)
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

  const handleGlobalKeyUp = useCallback((event) => {
    if (event.key === 'Escape') closeMenu()
    if (rootRef.current && !rootRef.current.contains(event.target)) closeMenu()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleGlobalMouseUp = useCallback((event) => {
    if (rootRef.current && rootRef.current.contains(event.target)) return
    closeMenu()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleOptionClick = (opt) => {
    selectOption(opt)
    closeMenu()
  }

  // dist 依賴不含 search / portal
  const openMenu = useCallback(() => {
    if (disabled || readOnly || isOpen) return
    if (
      !(
        isExternalSearch(search) ||
        filteredOptions.length !== 0 ||
        searchNoResultsLabel !== false
      )
    ) {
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
        initPopper(inputGroupRef.current, dropdownRef.current, popperOptions)
      }, 1)
    }
    inputRef.current?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    disabled,
    readOnly,
    isOpen,
    filteredOptions.length,
    searchNoResultsLabel,
    allowOnlyDefinedOptions,
    onShow,
    handleGlobalMouseUp,
    handleGlobalKeyUp,
    initPopper,
    popperOptions,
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
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp)
      window.removeEventListener('keyup', handleGlobalKeyUp)
    }
  }, [handleGlobalMouseUp, handleGlobalKeyUp])

  return (
    <CFormControlWrapper
      describedby={rest['aria-describedby']}
      feedback={feedback}
      feedbackInvalid={feedbackInvalid}
      feedbackValid={feedbackValid}
      id={id || `autocomplete-${generatedId}`}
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
          onClick={() => openMenu()}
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
                hintOption
                  ? `${query}${getOptionLabel(hintOption).slice(query.length)}`
                  : ''
              }
              ref={hintRef}
            />
          )}
          <input
            type="text"
            className="autocomplete-input"
            disabled={disabled}
            id={id || `autocomplete-${generatedId}`}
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
                    clearInput()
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
            aria-labelledby={id || `autocomplete-${generatedId}`}
            ref={dropdownRef}
          >
            <CAutocompleteOptions
              highlightOptionsOnSearch={highlightOptionsOnSearch}
              loading={loading}
              onOptionClick={(opt) => !disabled && !readOnly && handleOptionClick(opt)}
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
  highlightOptionsOnSearch: PropTypes.bool,
  indicator: PropTypes.bool,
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
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  virtualScroller: PropTypes.bool,
  visible: PropTypes.bool,
  visibleItems: PropTypes.number,
  ...CFormControlWrapper.propTypes,
}

CAutocomplete.displayName = 'CAutocomplete'

export { CAutocomplete as Autocomplete }
export default CAutocomplete
