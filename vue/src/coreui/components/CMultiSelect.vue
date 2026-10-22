<script>
import { computed, defineComponent, h, onMounted, onUnmounted, provide, ref, useId, watch } from 'vue'
import CConditionalTeleport from './CConditionalTeleport.vue'
import CFormControlWrapper from './CFormControlWrapper.vue'
import CMultiSelectGroupOption from './CMultiSelectGroupOption.vue'
import CMultiSelectOptions from './CMultiSelectOptions.vue'
import CMultiSelectSelection from './CMultiSelectSelection.vue'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { isRTL } from '../utils/isRTL.js'
import { usePopper } from '../composables/usePopper.js'

const deepEqual = (a, b) => {
  if (a === b) return true
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return a !== a && b !== b
  }
  if (a.constructor !== b.constructor) return false
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false
    for (let [index, item] of a.entries()) {
      if (!deepEqual(item, typeof b[index] === 'object' ? { ...b[index] } : b[index])) return false
    }
    return true
  }
  if (a instanceof Map && b instanceof Map) {
    if (a.size !== b.size) return false
    for (let [key, val] of a) {
      if (!b.has(key) || !deepEqual(val, b.get(key))) return false
    }
    return true
  }
  if (a instanceof Set && b instanceof Set) {
    if (a.size !== b.size) return false
    for (let item of a) {
      if (!b.has(item)) return false
    }
    return true
  }
  if (a instanceof RegExp && b instanceof RegExp) {
    return a.source === b.source && a.flags === b.flags
  }
  if (
    (a.valueOf !== Object.prototype.valueOf && a.valueOf() !== b.valueOf()) ||
    (a.toString !== Object.prototype.toString && a.toString() !== b.toString())
  ) {
    return false
  }
  let aKeys = Object.keys(a)
  let bKeys = Object.keys(b)
  if (aKeys.length !== bKeys.length) return false
  for (let key of aKeys) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false
  }
  for (let key of aKeys) {
    if (!deepEqual(a[key], b[key])) return false
  }
  return true
}

const useMultiSelectPopper = options => {
  const dropdownRefElement = ref(null)
  const dropdownMenuElement = ref(null)
  const isOpen = ref(false)
  const { popper, initPopper, destroyPopper } = usePopper()

  const popperOptions = computed(() => ({
    placement: isRTL(dropdownRefElement.value) ? 'bottom-end' : 'bottom-start',
    modifiers: [
      { name: 'preventOverflow', options: { boundary: 'clippingParents' } },
      { name: 'offset', options: { offset: [0, 2] } }
    ],
    ...options
  }))

  const closeDropdown = () => {
    isOpen.value = false
  }

  const openDropdown = () => {
    isOpen.value = true
  }

  const toggleDropdown = () => {
    isOpen.value = !isOpen.value
  }

  const updatePopper = () => {
    popper && popper.update()
  }

  const handleKeyup = event => {
    if (event.key === 'Escape') {
      isOpen.value = false
      return
    }
    if (event.key === 'Tab') {
      const active = document.activeElement
      if (dropdownRefElement.value?.contains(active) || dropdownMenuElement.value?.contains(active)) return
      isOpen.value = false
    }
  }

  const handleMouseup = event => {
    const target = event.target
    if (!dropdownMenuElement.value?.contains(target) && !dropdownRefElement.value?.contains(target)) {
      isOpen.value = false
    }
  }

  const addListeners = () => {
    window.addEventListener('mouseup', handleMouseup)
    window.addEventListener('keyup', handleKeyup)
  }

  const removeListeners = () => {
    window.removeEventListener('mouseup', handleMouseup)
    window.removeEventListener('keyup', handleKeyup)
  }

  watch(isOpen, val => {
    if (val) {
      addListeners()
      if (dropdownRefElement.value && dropdownMenuElement.value) {
        initPopper(dropdownRefElement.value, dropdownMenuElement.value, popperOptions.value)
      }
    } else {
      removeListeners()
      destroyPopper()
    }
  })

  onUnmounted(() => {
    removeListeners()
    destroyPopper()
  })

  return {
    dropdownRefElement,
    dropdownMenuElement,
    isOpen,
    closeDropdown,
    openDropdown,
    toggleDropdown,
    updatePopper
  }
}

const createCustomOption = (label, existingOptions) => {
  let normalized = label.toLowerCase().replaceAll(/\s/g, '-')
  let uniqueValue = normalized
  let count = 1
  while (existingOptions.some(item => String(item.value) === uniqueValue)) {
    uniqueValue = `${normalized}-${count}`
    count++
  }
  return [{ value: uniqueValue, label, custom: true }]
}

const filterOptionsBySearch = (searchValue, options) => {
  if (searchValue.length > 0 && options) {
    let result = []
    for (let item of options) {
      let filteredGroup =
        item.options &&
        item.options.filter(
          sub => sub.label && sub.label.toLowerCase().includes(searchValue.toLowerCase())
        )
      if (
        (item.label && item.label.toLowerCase().includes(searchValue.toLowerCase())) ||
        (filteredGroup && filteredGroup.length > 0)
      ) {
        result.push(Object.assign({}, item, filteredGroup && filteredGroup.length > 0 && { options: filteredGroup }))
      }
    }
    return result
  }
  return options
}

const flattenOptions = options => {
  let result = []
  for (let item of options) {
    if (Array.isArray(item.options)) {
      result.push(...item.options)
    } else {
      result.push(item)
    }
  }
  return result
}

const getSelectableOptions = container =>
  Array.from(container.querySelectorAll('.form-multi-select-option:not(.disabled):not(:disabled)'))

const isExternalSearch = search =>
  (typeof search === 'string' && search === 'external') ||
  (typeof search === 'object' && search !== null && search.external === true)

const isGlobalSearch = search =>
  (typeof search === 'string' && search === 'global') ||
  (typeof search === 'object' && search !== null && search.global === true)

const normalizeDisabledOptions = (options, disabled = false) =>
  (Array.isArray(options) ? options : []).map(item => {
    let isDisabled = disabled || Boolean(item.disabled)
    let normalized = isDisabled ? { ...item, disabled: true } : item
    return Array.isArray(item.options)
      ? { ...normalized, options: normalizeDisabledOptions(item.options, isDisabled) }
      : normalized
  })

const updateSelection = (multiple, newItems, currentSelection, removedItems) => {
  if (!multiple) {
    return newItems.length > 0 ? [newItems[0]] : []
  }
  let combined = [...currentSelection, ...newItems]
  if (removedItems) {
    combined = combined.filter(item => !removedItems.some(rem => rem.value === item.value))
  }
  let result = []
  for (let item of combined) {
    if (!result.some(existing => existing.value === item.value)) {
      result.push(item)
    }
  }
  return result
}

export default defineComponent({
  name: 'CMultiSelect',
  props: {
    allowCreateOptions: Boolean,
    ariaCleanerLabel: { type: String, default: 'Clear all selections' },
    ariaIndicatorLabel: { type: String, default: 'Toggle dropdown' },
    ariaSearchLabel: { type: String, default: 'Search options' },
    ariaTagDeleteLabel: { type: String, default: 'Remove' },
    cleaner: { type: Boolean, default: true },
    container: { type: [Object, String], default: 'body' },
    clearSearchOnSelect: Boolean,
    deselectAllLabel: { type: String, default: 'Deselect all' },
    deselectFilteredLabel: { type: String, default: 'Deselect filtered' },
    disabled: Boolean,
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    hideSelectAllOnSearchNoResults: { type: Boolean, default: true },
    id: String,
    invalid: Boolean,
    label: String,
    loading: Boolean,
    multiple: { type: Boolean, default: true },
    name: String,
    options: { type: Array, default: () => [] },
    optionsGroupsSelectable: Boolean,
    optionsGroupsStyle: {
      type: String,
      default: 'checkbox',
      validator: val => ['checkbox', 'text'].includes(val)
    },
    optionsMaxHeight: { type: [Number, String], default: 'auto' },
    optionsStyle: {
      type: String,
      default: 'checkbox',
      validator: val => ['checkbox', 'text'].includes(val)
    },
    placeholder: { type: String, default: 'Select...' },
    required: Boolean,
    resetSelectionOnOptionsChange: Boolean,
    search: {
      type: [Boolean, String, Object],
      default: true,
      validator: val => {
        if (typeof val === 'boolean') return true
        if (typeof val === 'string') return ['external', 'global'].includes(val)
        if (typeof val === 'object' && val) {
          const allowed = new Set(['external', 'global'])
          const keys = Object.keys(val)
          return keys.every(k => allowed.has(k)) ? keys.every(k => typeof val[k] === 'boolean') : false
        }
        return false
      }
    },
    searchNoResultsLabel: { type: String, default: 'no items' },
    selectAll: { type: Boolean, default: true },
    selectAllLabel: { type: String, default: 'Select all' },
    selectAllMode: {
      type: String,
      default: 'all',
      validator: val => ['all', 'filtered'].includes(val)
    },
    selectAllStyle: {
      type: String,
      default: 'checkbox',
      validator: val => ['checkbox', 'text'].includes(val)
    },
    selectFilteredLabel: { type: String, default: 'Select filtered' },
    selectionLimit: { type: Number, default: null },
    selectionType: {
      type: String,
      default: 'tags',
      validator: val => ['counter', 'tags', 'text'].includes(val)
    },
    selectionTypeCounterText: { type: String, default: 'item(s) selected' },
    size: { type: String, validator: val => ['sm', 'lg'].includes(val) },
    teleport: { type: [Boolean], default: false },
    text: String,
    tooltipFeedback: Boolean,
    valid: Boolean,
    value: [String, Number, Array],
    virtualScroller: Boolean,
    visible: Boolean,
    visibleItems: { type: Number, default: 10 }
  },
  emits: ['change', 'filterChange', 'hide', 'selectionLimit', 'show'],
  setup(props, { attrs, emit, slots }) {
    const rootRef = ref()
    const nativeSelectRef = ref()
    const searchInputRef = ref()
    const labelId = ref()
    const searchValue = ref('')
    const selectedItems = ref([])
    const customOptions = ref([])
    const id = useId()
    const {
      dropdownMenuElement: dropdownMenuRef,
      dropdownRefElement: dropdownTriggerRef,
      isOpen,
      closeDropdown,
      openDropdown,
      toggleDropdown,
      updatePopper
    } = useMultiSelectPopper()

    provide('nativeSelectRef', nativeSelectRef)

    let nativeLabelElement
    let generatedLabelId
    onMounted(() => {
      if (attrs['aria-label'] || attrs['aria-labelledby']) return
      const firstLabel = nativeSelectRef.value?.labels?.[0]
      if (firstLabel && !firstLabel.contains(rootRef.value)) {
        if (!firstLabel.id) {
          generatedLabelId = `${props.id ?? id}-label`
          firstLabel.id = generatedLabelId
          nativeLabelElement = firstLabel
        }
        labelId.value = firstLabel.id
      }
    })

    onUnmounted(() => {
      if (nativeLabelElement && nativeLabelElement.id === generatedLabelId) {
        nativeLabelElement.removeAttribute('id')
      }
    })

    const normalizedOptions = computed(() => normalizeDisabledOptions(props.options))

    const filteredOptions = computed(() => {
      const filtered = isExternalSearch(props.search)
        ? [...normalizedOptions.value, ...filterOptionsBySearch(searchValue.value, customOptions.value)]
        : filterOptionsBySearch(searchValue.value, [...normalizedOptions.value, ...customOptions.value])
      const result = []
      for (let item of filtered) {
        if (Array.isArray(item.options)) {
          result.push(item, ...item.options)
        } else {
          result.push(item)
        }
      }
      return result
    })

    const flattenedOptionsWithSelected = computed(() =>
      flattenOptions(normalizedOptions.value).map(item =>
        props.value && Array.isArray(props.value)
          ? { ...item, selected: props.value.includes(item.value) }
          : props.value === item.value
            ? { ...item, selected: true }
            : item
      )
    )

    const createdCustomOption = computed(() =>
      props.allowCreateOptions &&
      filteredOptions.value.some(item => item.label && item.label.toLowerCase() === searchValue.value.toLowerCase())
        ? false
        : searchInputRef.value && createCustomOption(String(searchValue.value), flattenedOptionsWithSelected.value)
    )

    const allEnabledOptions = computed(() =>
      flattenOptions([...normalizedOptions.value, ...customOptions.value]).filter(item => !item.disabled)
    )

    const filteredEnabledOptions = computed(() =>
      flattenOptions(
        isExternalSearch(props.search)
          ? [...normalizedOptions.value, ...filterOptionsBySearch(searchValue.value, customOptions.value)]
          : filterOptionsBySearch(searchValue.value, [...normalizedOptions.value, ...customOptions.value])
      ).filter(item => !item.disabled)
    )

    const displayOptions = computed(() =>
      filteredOptions.value.length === 0 && props.allowCreateOptions
        ? createdCustomOption.value || []
        : filteredOptions.value
    )

    const hasSelectionLimit = computed(() => props.multiple && typeof props.selectionLimit === 'number')
    const isSelectionLimitReached = computed(() => hasSelectionLimit.value && selectedItems.value.length >= props.selectionLimit)
    const clampToLimit = count => (hasSelectionLimit.value ? Math.min(count, props.selectionLimit) : count)

    const selectAllCounts = computed(() => {
      const selectedSet = new Set(selectedItems.value.map(item => item.value))
      const countIn = list => list.filter(item => 'value' in item && selectedSet.has(item.value)).length
      return props.selectAllMode === 'filtered'
        ? { selected: countIn(filteredEnabledOptions.value), total: filteredEnabledOptions.value.length }
        : { selected: countIn(allEnabledOptions.value), total: allEnabledOptions.value.length }
    })

    const isAllSelected = computed(() => {
      const total = clampToLimit(selectAllCounts.value.total)
      return total > 0 && selectAllCounts.value.selected >= total
    })

    const selectAllState = computed(() =>
      isAllSelected.value ? 'all' : selectAllCounts.value.selected === 0 ? 'none' : 'indeterminate'
    )

    const isFilteredActive = computed(
      () => props.selectAllMode === 'filtered' && filteredEnabledOptions.value.length < allEnabledOptions.value.length
    )

    const selectAllButtonLabel = computed(() =>
      isFilteredActive.value
        ? isAllSelected.value
          ? props.deselectFilteredLabel
          : props.selectFilteredLabel
        : isAllSelected.value
          ? props.deselectAllLabel
          : props.selectAllLabel
    )

    const headerState = computed(() => {
      const selectedSet = new Set(selectedItems.value.map(item => item.value))
      return {
        selected: selectedItems.value.length,
        total: allEnabledOptions.value.length,
        filtered: filteredEnabledOptions.value.length,
        filteredSelected: filteredEnabledOptions.value.filter(item => selectedSet.has(item.value)).length
      }
    })

    const applySelection = items => {
      if (!hasSelectionLimit.value) {
        selectedItems.value = updateSelection(props.multiple, items, selectedItems.value)
        return
      }
      const remaining = props.selectionLimit - selectedItems.value.length
      if (remaining <= 0) {
        emit('selectionLimit', props.selectionLimit)
        return
      }
      const selectedSet = new Set(selectedItems.value.map(item => item.value))
      const newItems = items.filter(item => 'value' in item && !selectedSet.has(item.value))
      selectedItems.value = updateSelection(props.multiple, newItems.slice(0, remaining), selectedItems.value)
      if (newItems.length > remaining) {
        emit('selectionLimit', props.selectionLimit)
      }
    }

    watch(
      flattenedOptionsWithSelected,
      () => {
        if (props.resetSelectionOnOptionsChange) {
          selectedItems.value = []
          return
        }
        const selected = flattenedOptionsWithSelected.value.filter(item => item.selected === true)
        const unselected = flattenedOptionsWithSelected.value.filter(item => item.selected === false)
        if (selected.length > 0 || unselected.length > 0) {
          const updated = updateSelection(props.multiple, selected, selectedItems.value, unselected)
          if (!deepEqual(updated, selectedItems.value)) {
            selectedItems.value = updated
          }
        }
      },
      { immediate: true }
    )

    watch(selectedItems, () => {
      nativeSelectRef.value?.dispatchEvent(new Event('change', { bubbles: true }))
      updatePopper()
    })

    watch(
      () => props.visible,
      val => {
        if (val) {
          openDropdown()
        } else {
          closeDropdown()
        }
      },
      { immediate: true }
    )

    watch(isOpen, () => {
      if (isOpen.value) {
        emit('show')
        if (props.teleport && dropdownMenuRef.value && dropdownTriggerRef.value) {
          dropdownMenuRef.value.style.minWidth = `${dropdownTriggerRef.value.offsetWidth}px`
        }
        searchInputRef.value?.focus()
        return
      }
      emit('hide')
      const active = document.activeElement
      const root = rootRef.value
      const menu = dropdownMenuRef.value
      if (root?.contains(active) || menu?.contains(active)) {
        if (props.search && searchInputRef.value) {
          searchInputRef.value.focus()
        } else {
          dropdownTriggerRef.value?.focus()
        }
      }
      searchValue.value = ''
      if (searchInputRef.value) {
        searchInputRef.value.value = ''
      }
    })

    const handleSearchInput = event => {
      const val = event.target.value
      searchValue.value = val.toLowerCase()
      emit('filterChange', val)
    }

    const handleSearchKeydown = event => {
      if ((!isOpen.value && event.key.length === 1 && !event.ctrlKey && !event.metaKey) || event.key === 'ArrowDown') {
        openDropdown()
      }
      if (
        event.key === 'ArrowDown' &&
        dropdownMenuRef.value &&
        searchInputRef.value &&
        searchInputRef.value.value.length === searchInputRef.value.selectionStart
      ) {
        event.preventDefault()
        const optionsList = getSelectableOptions(dropdownMenuRef.value)
        if (optionsList.length === 0) return
        const target = event.target
        getNextActiveElement(optionsList, target, event.key === 'ArrowDown', !optionsList.includes(target)).focus()
        return
      }
      if (event.key === 'Enter' && searchValue.value && props.allowCreateOptions) {
        event.preventDefault()
        if (!createdCustomOption.value) {
          selectedItems.value = [
            ...selectedItems.value,
            filteredOptions.value.find(item => String(item.label).toLowerCase() === searchValue.value.toLowerCase())
          ]
        } else {
          selectedItems.value = [...selectedItems.value, ...createdCustomOption.value]
          customOptions.value = [...customOptions.value, ...createdCustomOption.value]
        }
        searchValue.value = ''
        if (searchInputRef.value) {
          searchInputRef.value.value = ''
        }
        return
      }
      if (!(searchValue.value.length > 0) && (event.key === 'Backspace' || event.key === 'Delete')) {
        const lastEnabled = selectedItems.value.findLast(item => !item.disabled)
        if (lastEnabled) {
          selectedItems.value = selectedItems.value.filter(item => item.value !== lastEnabled.value)
        }
      }
    }

    const handleInputGroupKeydown = event => {
      if (!isOpen.value && (event.key === 'Enter' || event.key === 'ArrowDown')) {
        event.preventDefault()
        openDropdown()
        return
      }
      if (isOpen.value && dropdownMenuRef.value && event.key === 'ArrowDown') {
        event.preventDefault()
        const optionsList = getSelectableOptions(dropdownMenuRef.value)
        if (optionsList.length === 0) return
        const target = event.target
        getNextActiveElement(optionsList, target, event.key === 'ArrowDown', !optionsList.includes(target)).focus()
      }
    }

    const handleNativeSelectKeydown = event => {
      if (event.key === 'Tab' || event.key === 'Escape') return
      event.preventDefault()
      const isSingleChar = event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey
      if (!isOpen.value && (event.key === 'Enter' || event.key === 'ArrowDown' || (props.search && isSingleChar))) {
        openDropdown()
      }
      if (props.search && searchInputRef.value) {
        searchInputRef.value.focus()
        if (isSingleChar) {
          const val = searchInputRef.value.value + event.key
          searchInputRef.value.value = val
          searchValue.value = val.toLowerCase()
        }
      } else {
        dropdownTriggerRef.value?.focus()
      }
    }

    const handleGlobalSearchKeydown = event => {
      if (
        isGlobalSearch(props.search) &&
        searchInputRef.value &&
        (event.key.length === 1 || event.key === 'Backspace' || event.key === 'Delete')
      ) {
        searchInputRef.value.focus()
      }
    }

    const handleOptionSelect = option => {
      if (!props.multiple) {
        selectedItems.value = [option]
        closeDropdown()
        if (searchInputRef.value) {
          searchInputRef.value.value = ''
        }
        return
      }
      const isSelected = selectedItems.value.some(item => item.value === option.value)
      if (!isSelected && isSelectionLimitReached.value) {
        emit('selectionLimit', props.selectionLimit)
        return
      }
      if (option.custom && !customOptions.value.some(item => item.value === option.value)) {
        customOptions.value = [...customOptions.value, option]
      }
      if (props.clearSearchOnSelect || option.custom) {
        searchValue.value = ''
        if (searchInputRef.value) {
          searchInputRef.value.value = ''
          searchInputRef.value.focus()
        }
      }
      selectedItems.value = isSelected
        ? selectedItems.value.filter(item => item.value !== option.value)
        : [...selectedItems.value, option]
    }

    const selectAll = () => {
      applySelection(allEnabledOptions.value)
    }

    const deselectAll = () => {
      selectedItems.value = selectedItems.value.filter(item => item.disabled)
    }

    const selectFiltered = () => {
      applySelection(filteredEnabledOptions.value)
    }

    const deselectFiltered = () => {
      const filteredSet = new Set(filteredEnabledOptions.value.map(item => item.value))
      selectedItems.value = selectedItems.value.filter(item => item.disabled || !filteredSet.has(item.value))
    }

    const toggleSelectAll = () => {
      if (props.selectAllMode === 'filtered') {
        isAllSelected.value ? deselectFiltered() : selectFiltered()
      } else {
        isAllSelected.value ? deselectAll() : selectAll()
      }
    }

    const handleGroupSelect = group => {
      const selectedSet = new Set(selectedItems.value.map(item => item.value))
      const groupOptions = (group.options ?? []).filter(item => !item.disabled)
      if (groupOptions.length > 0 && groupOptions.every(item => selectedSet.has(item.value))) {
        const groupSet = new Set(groupOptions.map(item => item.value))
        selectedItems.value = selectedItems.value.filter(item => item.disabled || !groupSet.has(item.value))
      } else {
        applySelection(groupOptions)
      }
    }

    const actions = {
      selectAll,
      deselectAll,
      selectFiltered,
      deselectFiltered
    }

    return () => [
      h(
        CFormControlWrapper,
        {
          ...(typeof attrs['aria-describedby'] === 'string' && {
            describedby: attrs['aria-describedby']
          }),
          feedback: props.feedback,
          feedbackInvalid: props.feedbackInvalid,
          feedbackValid: props.feedbackValid,
          id: props.id ?? id,
          invalid: props.invalid,
          label: props.label,
          text: props.text,
          tooltipFeedback: props.tooltipFeedback,
          valid: props.valid
        },
        {
          default: () => [
            h(
              'div',
              {
                class: [
                  'form-multi-select',
                  {
                    disabled: props.disabled,
                    [`form-multi-select-${props.size}`]: props.size,
                    'is-invalid': props.invalid,
                    'is-valid': props.valid,
                    show: isOpen.value
                  }
                ],
                onKeydown: handleGlobalSearchKeydown,
                role: 'combobox',
                'aria-haspopup': 'listbox',
                'aria-expanded': isOpen.value,
                'aria-controls': `multi-select-listbox-${id}`,
                ...(attrs['aria-label'] && { 'aria-label': attrs['aria-label'] }),
                ...(!attrs['aria-label'] &&
                  (attrs['aria-labelledby'] || labelId.value) && {
                    'aria-labelledby': attrs['aria-labelledby'] || labelId.value
                  }),
                ...(props.teleport && {
                  'aria-owns': `multi-select-listbox-${id}`
                }),
                ...(props.disabled && { 'aria-disabled': true }),
                ref: rootRef
              },
              {
                default: () => [
                  h(CMultiSelectGroupOption, {
                    id: props.id ?? id,
                    multiple: props.multiple,
                    name: props.name,
                    options: selectedItems.value,
                    required: props.required,
                    value: props.multiple
                      ? selectedItems.value.map(item => item.value.toString())
                      : selectedItems.value.map(item => item.value)[0],
                    onChange: () => emit('change', selectedItems.value),
                    onKeydown: handleNativeSelectKeydown
                  }),
                  h(
                    'div',
                    {
                      class: 'form-multi-select-input-group',
                      ...(!props.search && !props.disabled && { tabIndex: 0 }),
                      onClick: () => {
                        props.disabled || openDropdown()
                      },
                      onKeydown: handleInputGroupKeydown,
                      ref: dropdownTriggerRef
                    },
                    {
                      default: () => [
                        h(
                          CMultiSelectSelection,
                          {
                            ariaTagDeleteLabel: props.ariaTagDeleteLabel,
                            disabled: props.disabled,
                            multiple: props.multiple,
                            placeholder: props.placeholder,
                            onRemove: item => !props.disabled && handleOptionSelect(item),
                            search: props.search,
                            selected: selectedItems.value,
                            selectionType: props.selectionType,
                            selectionTypeCounterText: props.selectionTypeCounterText
                          },
                          {
                            default: () =>
                              props.search
                                ? h('input', {
                                    type: 'text',
                                    class: 'form-multi-select-search',
                                    disabled: props.disabled,
                                    id: `search-${props.id ?? id}`,
                                    autocomplete: 'off',
                                    'aria-label': props.ariaSearchLabel,
                                    'aria-autocomplete': 'list',
                                    'aria-controls': `multi-select-listbox-${id}`,
                                    onInput: event => handleSearchInput(event),
                                    onKeydown: event => handleSearchKeydown(event),
                                    ...(selectedItems.value.length === 0 && {
                                      placeholder: props.placeholder
                                    }),
                                    ...(selectedItems.value.length > 0 &&
                                      props.selectionType === 'counter' && {
                                        placeholder: `${selectedItems.value.length} ${props.selectionTypeCounterText}`
                                      }),
                                    ...(selectedItems.value.length > 0 &&
                                      !props.multiple && {
                                        placeholder: selectedItems.value.map(item => item.label)[0]
                                      }),
                                    ...(props.multiple &&
                                      selectedItems.value.length > 0 &&
                                      props.selectionType !== 'counter' && {
                                        size: searchValue.value.length + 2
                                      }),
                                    ref: searchInputRef
                                  })
                                : selectedItems.value.length === 0 &&
                                  h(
                                    'span',
                                    { class: 'form-multi-select-placeholder' },
                                    { default: () => props.placeholder }
                                  )
                          }
                        ),
                        h(
                          'div',
                          { class: 'form-multi-select-buttons' },
                          {
                            default: () => [
                              !props.disabled &&
                                props.cleaner &&
                                selectedItems.value.length > 0 &&
                                h('button', {
                                  class: 'form-multi-select-cleaner',
                                  onClick: () => deselectAll(),
                                  type: 'button',
                                  'aria-label': props.ariaCleanerLabel
                                }),
                              h('button', {
                                class: 'form-multi-select-indicator',
                                onClick: event => {
                                  event.preventDefault()
                                  event.stopPropagation()
                                  props.disabled || toggleDropdown()
                                },
                                type: 'button',
                                'aria-label': props.ariaIndicatorLabel,
                                ...(props.disabled && { tabIndex: -1 })
                              })
                            ]
                          }
                        )
                      ]
                    }
                  ),
                  h(
                    CConditionalTeleport,
                    { container: props.container, teleport: props.teleport },
                    {
                      default: () =>
                        h(
                          'div',
                          {
                            class: [
                              'form-multi-select-dropdown',
                              { show: props.teleport && isOpen.value }
                            ],
                            id: `multi-select-listbox-${id}`,
                            onKeydown: handleGlobalSearchKeydown,
                            role: 'listbox',
                            'aria-labelledby': props.id ?? id,
                            'aria-multiselectable': props.multiple,
                            ref: dropdownMenuRef
                          },
                          {
                            default: () => [
                              (slots.header ||
                                (props.multiple &&
                                  props.selectAll &&
                                  !(
                                    props.hideSelectAllOnSearchNoResults &&
                                    searchValue.value.length > 0 &&
                                    displayOptions.value.length === 0
                                  ))) &&
                                h('div', { class: 'form-multi-select-dropdown-header' }, [
                                  slots.header
                                    ? h(
                                        'div',
                                        { onClick: event => event.stopPropagation() },
                                        slots.header({ state: headerState.value, actions })
                                      )
                                    : h(
                                        'button',
                                        {
                                          class: [
                                            'form-multi-select-all',
                                            {
                                              'form-multi-select-all-with-checkbox':
                                                props.selectAllStyle === 'checkbox',
                                              'form-multi-selected':
                                                props.selectAllStyle === 'checkbox' &&
                                                selectAllState.value === 'all',
                                              'form-multi-select-indeterminate':
                                                props.selectAllStyle === 'checkbox' &&
                                                selectAllState.value === 'indeterminate'
                                            }
                                          ],
                                          onClick: () => toggleSelectAll(),
                                          type: 'button'
                                        },
                                        selectAllButtonLabel.value
                                      )
                                ]),
                              h(CMultiSelectOptions, {
                                loading: props.loading,
                                onGroupClick: group => handleGroupSelect(group),
                                onOptionClick: option => handleOptionSelect(option),
                                options: displayOptions.value,
                                optionsGroupsSelectable: props.optionsGroupsSelectable && props.multiple,
                                optionsGroupsStyle: props.optionsGroupsStyle,
                                optionsMaxHeight: props.optionsMaxHeight,
                                optionsStyle: props.optionsStyle,
                                scopedSlots: slots,
                                searchNoResultsLabel: props.searchNoResultsLabel,
                                selected: selectedItems.value,
                                virtualScroller: props.virtualScroller,
                                visibleItems: props.visibleItems
                              })
                            ]
                          }
                        )
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    ]
  }
})
</script>
