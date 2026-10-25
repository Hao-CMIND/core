import React, {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { isRTL } from '../utils/isRTL.js'
import { usePopper } from '../hooks/usePopper.js'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { CConditionalPortal } from './CConditionalPortal.jsx'
import { CFormControlWrapper } from './CFormControlWrapper.jsx'
import { CMultiSelectOptions } from './CMultiSelectOptions.jsx'
import { CMultiSelectSelection } from './CMultiSelectSelection.jsx'

const renderNativeOptions = (options) =>
  options &&
  options.map((item, index) =>
    item.options ? (
      <optgroup key={index} label={item.label}>
        {renderNativeOptions(item.options)}
      </optgroup>
    ) : (
      <option key={index} value={item.value} disabled={item.disabled}>
        {item.label}
      </option>
    )
  )

const CMultiSelectNativeSelect = ({
  id,
  multiple,
  name,
  onChange,
  onKeyDown,
  options,
  required,
  value,
  ref,
}) => (
  <select
    className="form-multi-select"
    id={id}
    multiple={multiple}
    name={name}
    required={required}
    tabIndex={-1}
    aria-hidden="true"
    value={value}
    onChange={onChange}
    onKeyDown={onKeyDown}
    ref={ref}
  >
    {renderNativeOptions(options)}
  </select>
)

CMultiSelectNativeSelect.propTypes = {
  id: PropTypes.string,
  multiple: PropTypes.bool,
  name: PropTypes.string,
  onChange: PropTypes.func,
  onKeyDown: PropTypes.func,
  options: PropTypes.array,
  required: PropTypes.bool,
  value: PropTypes.any,
}

CMultiSelectNativeSelect.displayName = 'CMultiSelectNativeSelect'

const createCustomOption = (text, existing) => {
  const base = text.toLowerCase().replaceAll(/\s/g, '-')
  let candidate = base
  let counter = 1
  while (existing.some((opt) => String(opt.value) === candidate)) {
    candidate = `${base}-${counter}`
    counter++
  }
  return [{ value: candidate, label: text, custom: true }]
}

const filterOptions = (query, items) => {
  if (query.length > 0 && items) {
    const result = []
    for (const item of items) {
      const filteredSub =
        item.options &&
        item.options.filter(
          (opt) => opt.label && opt.label.toLowerCase().includes(query.toLowerCase())
        )
      if (
        (item.label && item.label.toLowerCase().includes(query.toLowerCase())) ||
        (filteredSub && filteredSub.length > 0)
      ) {
        result.push({
          ...item,
          ...(filteredSub && filteredSub.length > 0 && { options: filteredSub }),
        })
      }
    }
    return result
  }
  return items
}

const flattenOptions = (items) => {
  const result = []
  for (const item of items) {
    if (Array.isArray(item.options)) {
      result.push(...item.options)
    } else {
      result.push(item)
    }
  }
  return result
}

const getFocusableOptions = (container) =>
  Array.from(
    container.querySelectorAll(
      '.form-multi-select-option:not(.disabled):not(:disabled)'
    )
  )

const isExternalSearch = (search) =>
  (typeof search === 'string' && search === 'external') ||
  (typeof search === 'object' && search.external === true)

const isGlobalSearch = (search) =>
  (typeof search === 'string' && search === 'global') ||
  (typeof search === 'object' && search.global === true)

const markDisabled = (items, disabled = false) =>
  (Array.isArray(items) ? items : []).map((item) => {
    const isDis = disabled || Boolean(item.disabled)
    const updated = isDis ? { ...item, disabled: true } : item
    return Array.isArray(item.options)
      ? { ...updated, options: markDisabled(item.options, isDis) }
      : updated
  })

const mergeSelections = (multiple, incoming, existing, removed) => {
  if (!multiple) {
    return incoming.length > 0 ? [incoming[0]] : []
  }
  let list = [...existing, ...incoming]
  if (removed) {
    list = list.filter((item) => !removed.some((rem) => rem.value === item.value))
  }
  const result = []
  for (const item of list) {
    if (!result.some((r) => r.value === item.value)) {
      result.push(item)
    }
  }
  return result
}

/**
 * CMultiSelect component.
 * Source: vanilla/react_dist/components/CMultiSelect.D9YsBVuB.js
 */
export const CMultiSelect = ({
  allowCreateOptions,
  ariaCleanerLabel = 'Clear all selections',
  ariaIndicatorLabel = 'Toggle visibility of options menu',
  ariaSearchLabel = 'Search options',
  ariaTagDeleteLabel = 'Remove',
  className,
  cleaner = true,
  clearSearchOnSelect,
  container,
  deselectAllLabel = 'Deselect all',
  deselectFilteredLabel = 'Deselect filtered',
  disabled,
  feedback,
  feedbackInvalid,
  feedbackValid,
  headerTemplate,
  hideSelectAllOnSearchNoResults = true,
  id,
  invalid,
  label,
  loading,
  multiple = true,
  name,
  onChange,
  onFilterChange,
  onHide,
  onSelectionLimit,
  onShow,
  options = [],
  optionsMaxHeight = 'auto',
  optionsStyle = 'checkbox',
  optionsTemplate,
  optionsGroupsSelectable = false,
  optionsGroupsStyle = 'checkbox',
  optionsGroupsTemplate,
  placeholder = 'Select...',
  portal = false,
  required,
  resetSelectionOnOptionsChange = false,
  search = true,
  searchNoResultsLabel = 'No results found',
  selectAll = true,
  selectAllLabel = 'Select all',
  selectAllMode = 'all',
  selectAllStyle = 'checkbox',
  selectFilteredLabel = 'Select filtered',
  selectionLimit,
  selectionType = 'tags',
  selectionTypeCounterText = 'item(s) selected',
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
  const dropdownRef = useRef(null)
  const inputGroupRef = useRef(null)
  const searchInputRef = useRef(null)
  const nativeSelectRef = useRef(null)
  const isInitialMount = useRef(true)
  const prevIsOpen = useRef(false)
  const generatedId = useId()

  const [isOpen, setIsOpen] = useState(false)
  const [ariaLabelledby, setAriaLabelledby] = useState()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItems, setSelectedItems] = useState([])
  const [customCreatedOptions, setCustomCreatedOptions] = useState([])

  const { popper, initPopper, destroyPopper } = usePopper()

  const normalizedOptions = useMemo(
    () => markDisabled(options),
    [options]
  )

  const activeFilteredOptions = useMemo(() => {
    const source = isExternalSearch(search)
      ? [...normalizedOptions, ...filterOptions(searchQuery, customCreatedOptions)]
      : filterOptions(searchQuery, [...normalizedOptions, ...customCreatedOptions])
    const flat = []
    for (const item of source) {
      if (Array.isArray(item.options)) {
        flat.push(item, ...item.options)
      } else {
        flat.push(item)
      }
    }
    return flat
  }, [normalizedOptions, searchQuery, customCreatedOptions, search])

  const initialParsedOptions = useMemo(
    () =>
      flattenOptions(normalizedOptions).map((opt) =>
        value && Array.isArray(value)
          ? { ...opt, selected: value.includes(opt.value) }
          : value === opt.value
            ? { ...opt, selected: true }
            : opt
      ),
    [normalizedOptions, value]
  )

  const createdOptionCandidate = useMemo(() => {
    if (
      allowCreateOptions &&
      activeFilteredOptions.some(
        (opt) =>
          opt.label &&
          opt.label.toLowerCase() === searchQuery.toLowerCase()
      )
    ) {
      return false
    }
    return (
      searchInputRef.current &&
      createCustomOption(String(searchQuery), initialParsedOptions)
    )
  }, [allowCreateOptions, activeFilteredOptions, searchQuery, initialParsedOptions])

  const dropdownDisplayOptions =
    activeFilteredOptions.length === 0 && allowCreateOptions
      ? createdOptionCandidate || []
      : activeFilteredOptions

  const allAvailableFlat = useMemo(
    () =>
      flattenOptions([...normalizedOptions, ...customCreatedOptions]).filter(
        (opt) => !opt.disabled
      ),
    [normalizedOptions, customCreatedOptions]
  )

  const filteredAvailableFlat = useMemo(
    () =>
      flattenOptions(
        isExternalSearch(search)
          ? [...normalizedOptions, ...filterOptions(searchQuery, customCreatedOptions)]
          : filterOptions(searchQuery, [...normalizedOptions, ...customCreatedOptions])
      ).filter((opt) => !opt.disabled),
    [normalizedOptions, searchQuery, customCreatedOptions, search]
  )

  const selectedValueSet = new Set(selectedItems.map((opt) => opt.value))
  const countSelected = (items) =>
    items.filter((item) => selectedValueSet.has(item.value)).length

  const hasSelectionLimit = multiple && typeof selectionLimit === 'number'
  const isLimitReached = hasSelectionLimit && selectedItems.length >= selectionLimit
  const capLimit = (count) =>
    hasSelectionLimit ? Math.min(count, selectionLimit) : count

  const applySelectionBatch = (batch) => {
    if (!hasSelectionLimit) {
      setSelectedItems(mergeSelections(multiple, batch, selectedItems))
      return
    }
    const remaining = selectionLimit - selectedItems.length
    if (remaining <= 0) {
      onSelectionLimit?.(selectionLimit)
      return
    }
    const unselectedBatch = batch.filter(
      (item) => !selectedValueSet.has(item.value)
    )
    setSelectedItems(
      mergeSelections(multiple, unselectedBatch.slice(0, remaining), selectedItems)
    )
    if (unselectedBatch.length > remaining) {
      onSelectionLimit?.(selectionLimit)
    }
  }

  const selectionMetrics =
    selectAllMode === 'filtered'
      ? {
          selected: countSelected(filteredAvailableFlat),
          total: filteredAvailableFlat.length,
        }
      : {
          selected: countSelected(allAvailableFlat),
          total: allAvailableFlat.length,
        }

  const effectiveTotal = capLimit(selectionMetrics.total)
  const isAllSelected =
    effectiveTotal > 0 && selectionMetrics.selected >= effectiveTotal
  const selectAllState = isAllSelected
    ? 'all'
    : selectionMetrics.selected === 0
      ? 'none'
      : 'indeterminate'

  const selectAllBtnText =
    selectAllMode === 'filtered' &&
    filteredAvailableFlat.length < allAvailableFlat.length
      ? isAllSelected
        ? deselectFilteredLabel
        : selectFilteredLabel
      : isAllSelected
        ? deselectAllLabel
        : selectAllLabel

  const headerContext = {
    selected: selectedItems.length,
    total: allAvailableFlat.length,
    filtered: filteredAvailableFlat.length,
    filteredSelected: countSelected(filteredAvailableFlat),
  }

  useEffect(() => {
    if (rest['aria-label'] || rest['aria-labelledby']) {
      setAriaLabelledby(undefined)
      return
    }
    const labelEl = nativeSelectRef.current?.labels?.[0]
    if (!labelEl || labelEl.contains(inputGroupRef.current)) {
      setAriaLabelledby(undefined)
      return
    }
    if (labelEl.id) {
      setAriaLabelledby(labelEl.id)
      return
    }
    const labelId = id
      ? `${id}-label`
      : `multi-select-label-${generatedId.replaceAll(':', '')}`
    labelEl.id = labelId
    setAriaLabelledby(labelId)
    return () => {
      if (labelEl.id === labelId) {
        labelEl.removeAttribute('id')
      }
    }
  }, [id, generatedId, rest])

  useEffect(() => {
    if (!isInitialMount.current && resetSelectionOnOptionsChange) {
      setSelectedItems([])
      return
    }
    const preSelected = initialParsedOptions.filter((opt) => opt.selected === true)
    const preUnselected = initialParsedOptions.filter((opt) => opt.selected === false)
    if (preSelected.length > 0 || preUnselected.length > 0) {
      setSelectedItems(
        mergeSelections(multiple, preSelected, selectedItems, preUnselected)
      )
    }
  }, [initialParsedOptions])

  useEffect(() => {
    if (!isInitialMount.current) {
      onFilterChange?.(searchQuery)
    }
  }, [searchQuery, onFilterChange])

  useEffect(() => {
    if (!isInitialMount.current && nativeSelectRef.current) {
      nativeSelectRef.current.dispatchEvent(new Event('change', { bubbles: true }))
    }
    popper?.update()
  }, [selectedItems, popper])

  useEffect(() => {
    if (visible) {
      openDropdown()
    } else {
      closeDropdown()
    }
  }, [visible])

  const openDropdown = () => {
    setIsOpen(true)
  }

  const closeDropdown = () => {
    setIsOpen(false)
  }

  const toggleDropdown = () => {
    setIsOpen((prev) => !prev)
  }

  useEffect(() => {
    const handleMouseUp = (e) => {
      if (
        dropdownRef.current?.contains(e.target) ||
        inputGroupRef.current?.contains(e.target)
      ) {
        return
      }
      setIsOpen(false)
    }

    const handleKeyUp = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        return
      }
      if (e.key === 'Tab') {
        if (
          inputGroupRef.current?.contains(document.activeElement) ||
          dropdownRef.current?.contains(document.activeElement)
        ) {
          return
        }
        setIsOpen(false)
      }
    }

    if (isOpen) {
      window.addEventListener('mouseup', handleMouseUp)
      window.addEventListener('keyup', handleKeyUp)
      if (inputGroupRef.current && dropdownRef.current) {
        initPopper(inputGroupRef.current, dropdownRef.current, {
          placement: isRTL(inputGroupRef.current)
            ? 'bottom-end'
            : 'bottom-start',
          modifiers: [
            { name: 'preventOverflow', options: { boundary: 'clippingParents' } },
            { name: 'offset', options: { offset: [0, 2] } },
          ],
        })
      }
    } else {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('keyup', handleKeyUp)
      destroyPopper()
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('keyup', handleKeyUp)
      destroyPopper()
    }
  }, [isOpen, initPopper, destroyPopper])

  useEffect(() => {
    if (isOpen) {
      onShow?.()
      if (portal && dropdownRef.current && inputGroupRef.current) {
        dropdownRef.current.style.minWidth = `${inputGroupRef.current.offsetWidth}px`
      }
      searchInputRef.current?.focus()
    } else if (prevIsOpen.current) {
      onHide?.()
    }
    prevIsOpen.current = isOpen

    return () => {
      if (isOpen) {
        const active = document.activeElement
        if (
          dropdownRef.current?.contains(active) ||
          inputGroupRef.current?.contains(active)
        ) {
          if (search && searchInputRef.current) {
            searchInputRef.current.focus()
          } else {
            inputGroupRef.current?.focus()
          }
        }
      }
      setSearchQuery('')
      if (searchInputRef.current) {
        searchInputRef.current.value = ''
      }
    }
  }, [isOpen, portal, onShow, onHide, search])

  useEffect(() => {
    isInitialMount.current = false
  }, [])

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value)
  }

  const handleSearchKeyDown = (event) => {
    if (
      (!isOpen &&
        event.key.length === 1 &&
        !event.ctrlKey &&
        !event.metaKey) ||
      event.key === 'ArrowDown'
    ) {
      openDropdown()
    }

    if (
      event.key === 'ArrowDown' &&
      dropdownRef.current &&
      searchInputRef.current &&
      searchInputRef.current.value.length === searchInputRef.current.selectionStart
    ) {
      event.preventDefault()
      const optionsElements = getFocusableOptions(dropdownRef.current)
      if (optionsElements.length === 0) return
      const target = event.target
      getNextActiveElement(
        optionsElements,
        target,
        event.key === 'ArrowDown',
        !optionsElements.includes(target)
      ).focus()
      return
    }

    if (event.key === 'Enter' && searchQuery && allowCreateOptions) {
      event.preventDefault()
      if (createdOptionCandidate) {
        setSelectedItems([...selectedItems, ...createdOptionCandidate])
        setCustomCreatedOptions([
          ...customCreatedOptions,
          ...createdOptionCandidate,
        ])
      } else {
        const found = activeFilteredOptions.find(
          (opt) =>
            String(opt.label).toLowerCase() === searchQuery.toLowerCase()
        )
        if (found) {
          setSelectedItems([...selectedItems, found])
        }
      }
      setSearchQuery('')
      if (searchInputRef.current) {
        searchInputRef.current.value = ''
      }
      return
    }

    if (
      !(searchQuery.length > 0) &&
      (event.key === 'Backspace' || event.key === 'Delete')
    ) {
      const lastEnabled = selectedItems.findLast((opt) => !opt.disabled)
      if (lastEnabled) {
        setSelectedItems(
          selectedItems.filter((opt) => opt.value !== lastEnabled.value)
        )
      }
    }
  }

  const handleInputGroupKeyDown = (event) => {
    if (!isOpen && (event.key === 'Enter' || event.key === 'ArrowDown')) {
      event.preventDefault()
      openDropdown()
      return
    }
    if (isOpen && dropdownRef.current && event.key === 'ArrowDown') {
      event.preventDefault()
      const optionsElements = getFocusableOptions(dropdownRef.current)
      if (optionsElements.length === 0) return
      const target = event.target
      getNextActiveElement(
        optionsElements,
        target,
        event.key === 'ArrowDown',
        !optionsElements.includes(target)
      ).focus()
    }
  }

  const handleNativeSelectKeyDown = (event) => {
    if (event.key === 'Tab' || event.key === 'Escape') return
    event.preventDefault()
    const isSingleChar =
      event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey
    if (
      !isOpen &&
      (event.key === 'Enter' ||
        event.key === 'ArrowDown' ||
        (search && isSingleChar))
    ) {
      openDropdown()
    }
    if (search && searchInputRef.current) {
      searchInputRef.current.focus()
      if (isSingleChar) {
        const updated = searchInputRef.current.value + event.key
        searchInputRef.current.value = updated
        setSearchQuery(updated)
      }
    } else {
      inputGroupRef.current?.focus()
    }
  }

  const handleRootKeyDown = (event) => {
    if (
      isGlobalSearch(search) &&
      searchInputRef.current &&
      (event.key.length === 1 ||
        event.key === 'Backspace' ||
        event.key === 'Delete')
    ) {
      searchInputRef.current.focus()
    }
  }

  const handleOptionClick = (opt) => {
    if (!multiple) {
      setSelectedItems([opt])
      closeDropdown()
      setSearchQuery('')
      if (searchInputRef.current) {
        searchInputRef.current.value = ''
      }
      return
    }

    const isAlreadySelected = selectedItems.some((s) => s.value === opt.value)
    if (!isAlreadySelected && isLimitReached) {
      onSelectionLimit?.(selectionLimit)
      return
    }

    if (opt.custom && !customCreatedOptions.some((c) => c.value === opt.value)) {
      setCustomCreatedOptions([...customCreatedOptions, opt])
    }

    if (clearSearchOnSelect || opt.custom) {
      setSearchQuery('')
      if (searchInputRef.current) {
        searchInputRef.current.value = ''
        searchInputRef.current.focus()
      }
    }

    setSelectedItems(
      isAlreadySelected
        ? selectedItems.filter((s) => s.value !== opt.value)
        : [...selectedItems, opt]
    )
  }

  const selectAllItems = () => applySelectionBatch(allAvailableFlat)
  const deselectAllItems = () =>
    setSelectedItems(selectedItems.filter((opt) => opt.disabled))
  const selectFilteredItems = () => applySelectionBatch(filteredAvailableFlat)
  const deselectFilteredItems = () => {
    const filteredSet = new Set(filteredAvailableFlat.map((opt) => opt.value))
    setSelectedItems(
      selectedItems.filter((opt) => opt.disabled || !filteredSet.has(opt.value))
    )
  }

  const handleSelectAllToggle = () => {
    if (selectAllMode === 'filtered') {
      if (isAllSelected) {
        deselectFilteredItems()
      } else {
        selectFilteredItems()
      }
    } else if (isAllSelected) {
      deselectAllItems()
    } else {
      selectAllItems()
    }
  }

  const handleGroupClick = (group) => {
    const validGroupOptions = (group.options ?? []).filter((opt) => !opt.disabled)
    if (
      validGroupOptions.length > 0 &&
      validGroupOptions.every((opt) => selectedValueSet.has(opt.value))
    ) {
      const groupSet = new Set(validGroupOptions.map((opt) => opt.value))
      setSelectedItems(
        selectedItems.filter(
          (opt) => opt.disabled || !groupSet.has(opt.value)
        )
      )
    } else {
      applySelectionBatch(validGroupOptions)
    }
  }

  const headerActions = {
    selectAll: selectAllItems,
    deselectAll: deselectAllItems,
    selectFiltered: selectFilteredItems,
    deselectFiltered: deselectFilteredItems,
  }

  const selectId = id ?? generatedId

  return (
    <CFormControlWrapper
      describedby={rest['aria-describedby']}
      feedback={feedback}
      feedbackInvalid={feedbackInvalid}
      feedbackValid={feedbackValid}
      id={selectId}
      invalid={invalid}
      label={label}
      text={text}
      tooltipFeedback={tooltipFeedback}
      valid={valid}
    >
      <div
        className={classNames(
          'form-multi-select',
          {
            [`form-multi-select-${size}`]: size,
            disabled,
            'is-invalid': invalid,
            'is-valid': valid,
            show: isOpen,
          },
          className
        )}
        onKeyDown={handleRootKeyDown}
        ref={ref}
      >
        <CMultiSelectNativeSelect
          id={selectId}
          multiple={multiple}
          name={name}
          options={selectedItems}
          required={required}
          value={
            multiple
              ? selectedItems.map((opt) => opt.value.toString())
              : selectedItems.map((opt) => opt.value)[0]
          }
          onChange={() => onChange?.(selectedItems)}
          onKeyDown={handleNativeSelectKeyDown}
          ref={nativeSelectRef}
        />
        <div
          className="form-multi-select-input-group"
          {...(!search && !disabled && { tabIndex: 0 })}
          onClick={() => !disabled && openDropdown()}
          onKeyDown={handleInputGroupKeyDown}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          {...(rest['aria-label'] && { 'aria-label': rest['aria-label'] })}
          {...((rest['aria-labelledby'] || ariaLabelledby) && {
            'aria-labelledby': rest['aria-labelledby'] || ariaLabelledby,
          })}
          aria-controls={`multiselect-listbox-${generatedId}`}
          {...(portal && {
            'aria-owns': `multiselect-listbox-${generatedId}`,
          })}
          {...(disabled && { 'aria-disabled': true })}
          ref={inputGroupRef}
        >
          <CMultiSelectSelection
            ariaTagDeleteLabel={ariaTagDeleteLabel}
            disabled={disabled}
            multiple={multiple}
            onRemove={(opt) => !disabled && handleOptionClick(opt)}
            placeholder={placeholder}
            search={search}
            selected={selectedItems}
            selectionType={selectionType}
            selectionTypeCounterText={selectionTypeCounterText}
          >
            {search && (
              <input
                type="text"
                className="form-multi-select-search"
                disabled={disabled}
                id={`search${selectId}`}
                autoComplete="off"
                aria-label={ariaSearchLabel}
                aria-autocomplete="list"
                aria-controls={`multiselect-listbox-${generatedId}`}
                onChange={handleSearchChange}
                onKeyDown={handleSearchKeyDown}
                {...(selectedItems.length === 0 && { placeholder })}
                {...(selectedItems.length > 0 &&
                  selectionType === 'counter' && {
                    placeholder: `${selectedItems.length} ${selectionTypeCounterText}`,
                  })}
                {...(selectedItems.length > 0 &&
                  !multiple && {
                    placeholder: selectedItems.map((opt) => opt.label)[0],
                  })}
                {...(multiple &&
                  selectedItems.length > 0 &&
                  selectionType !== 'counter' && {
                    size: searchQuery.length + 2,
                  })}
                ref={searchInputRef}
              />
            )}
            {!search && selectedItems.length === 0 && (
              <span className="form-multi-select-placeholder">
                {placeholder}
              </span>
            )}
          </CMultiSelectSelection>
          <div className="form-multi-select-buttons">
            {!disabled && cleaner && selectedItems.length > 0 && (
              <button
                type="button"
                className="form-multi-select-cleaner"
                onClick={deselectAllItems}
                aria-label={ariaCleanerLabel}
              />
            )}
            <button
              type="button"
              className="form-multi-select-indicator"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                if (!disabled) {
                  toggleDropdown()
                }
              }}
              {...(disabled && { tabIndex: -1 })}
              aria-label={ariaIndicatorLabel}
            />
          </div>
        </div>
        <CConditionalPortal container={container} portal={portal}>
          <div
            className={classNames('form-multi-select-dropdown', {
              show: portal && isOpen,
            })}
            id={`multiselect-listbox-${generatedId}`}
            onKeyDown={handleRootKeyDown}
            role="listbox"
            aria-multiselectable={multiple}
            ref={dropdownRef}
          >
            {(headerTemplate ||
              (multiple &&
                selectAll &&
                !(
                  hideSelectAllOnSearchNoResults &&
                  searchQuery.length > 0 &&
                  dropdownDisplayOptions.length === 0
                ))) && (
              <div className="form-multi-select-dropdown-header">
                {headerTemplate ? (
                  <div onClick={(e) => e.stopPropagation()}>
                    {headerTemplate(headerContext, headerActions)}
                  </div>
                ) : (
                  <button
                    type="button"
                    className={classNames('form-multi-select-all', {
                      'form-multi-select-all-with-checkbox':
                        selectAllStyle === 'checkbox',
                      'form-multi-selected':
                        selectAllStyle === 'checkbox' &&
                        selectAllState === 'all',
                      'form-multi-select-indeterminate':
                        selectAllStyle === 'checkbox' &&
                        selectAllState === 'indeterminate',
                    })}
                    onClick={handleSelectAllToggle}
                  >
                    {selectAllBtnText}
                  </button>
                )}
              </div>
            )}
            <CMultiSelectOptions
              loading={loading}
              onGroupOnClick={(group) => !disabled && handleGroupClick(group)}
              onOptionOnClick={(opt) => !disabled && handleOptionClick(opt)}
              options={dropdownDisplayOptions}
              optionsGroupsSelectable={optionsGroupsSelectable && multiple}
              optionsGroupsStyle={optionsGroupsStyle}
              optionsMaxHeight={optionsMaxHeight}
              optionsStyle={optionsStyle}
              optionsTemplate={optionsTemplate}
              optionsGroupsTemplate={optionsGroupsTemplate}
              searchNoResultsLabel={searchNoResultsLabel}
              selected={selectedItems}
              virtualScroller={virtualScroller}
              visibleItems={visibleItems}
            />
          </div>
        </CConditionalPortal>
      </div>
    </CFormControlWrapper>
  )
}

CMultiSelect.propTypes = {
  allowCreateOptions: PropTypes.bool,
  ariaCleanerLabel: PropTypes.string,
  ariaIndicatorLabel: PropTypes.string,
  ariaSearchLabel: PropTypes.string,
  ariaTagDeleteLabel: PropTypes.string,
  className: PropTypes.string,
  cleaner: PropTypes.bool,
  clearSearchOnSelect: PropTypes.bool,
  container: PropTypes.any,
  deselectAllLabel: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  deselectFilteredLabel: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node,
  ]),
  disabled: PropTypes.bool,
  feedback: PropTypes.node,
  feedbackInvalid: PropTypes.node,
  feedbackValid: PropTypes.node,
  headerTemplate: PropTypes.func,
  hideSelectAllOnSearchNoResults: PropTypes.bool,
  id: PropTypes.string,
  invalid: PropTypes.bool,
  label: PropTypes.node,
  loading: PropTypes.bool,
  multiple: PropTypes.bool,
  name: PropTypes.string,
  onChange: PropTypes.func,
  onFilterChange: PropTypes.func,
  onHide: PropTypes.func,
  onSelectionLimit: PropTypes.func,
  onShow: PropTypes.func,
  options: PropTypes.array.isRequired,
  optionsMaxHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  optionsStyle: PropTypes.oneOf(['checkbox', 'text']),
  optionsTemplate: PropTypes.func,
  optionsGroupsSelectable: PropTypes.bool,
  optionsGroupsStyle: PropTypes.oneOf(['checkbox', 'text']),
  optionsGroupsTemplate: PropTypes.func,
  placeholder: PropTypes.string,
  portal: PropTypes.bool,
  required: PropTypes.bool,
  resetSelectionOnOptionsChange: PropTypes.bool,
  search: PropTypes.oneOfType([
    PropTypes.bool,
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
  selectAll: PropTypes.bool,
  selectAllLabel: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  selectAllMode: PropTypes.oneOf(['all', 'filtered']),
  selectAllStyle: PropTypes.oneOf(['checkbox', 'text']),
  selectFilteredLabel: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.node,
  ]),
  selectionLimit: PropTypes.number,
  selectionType: PropTypes.oneOf(['counter', 'tags', 'text']),
  selectionTypeCounterText: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'lg']),
  text: PropTypes.node,
  tooltipFeedback: PropTypes.bool,
  valid: PropTypes.bool,
  value: PropTypes.oneOfType([
    PropTypes.number,
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.number),
    PropTypes.arrayOf(PropTypes.string),
  ]),
  virtualScroller: PropTypes.bool,
  visible: PropTypes.bool,
  visibleItems: PropTypes.number,
}

CMultiSelect.displayName = 'CMultiSelect'
