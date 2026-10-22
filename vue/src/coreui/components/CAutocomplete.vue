<script>
import { computed, defineComponent, h, nextTick, onMounted, onUnmounted, ref, useId, watch } from 'vue'
import { createPopper } from '@popperjs/core'
import CConditionalTeleport from './CConditionalTeleport.vue'
import CFormControlWrapper from './CFormControlWrapper.vue'
import CAutocompleteOptions from './CAutocompleteOptions.vue'

const filterOptions = (options, search) => {
  let result = []
  options.forEach(item => {
    if (typeof item !== 'string' && 'options' in item && Array.isArray(item.options)) {
      let nested = filterOptions(item.options, search)
      if (nested.length > 0) {
        result.push({ ...item, options: nested })
      }
    } else if (getOptionLabel(item).toLowerCase().includes(search.toLowerCase())) {
      result.push(item)
    }
  })
  return result
}

const flattenOptions = options => {
  let result = []
  for (let item of options) {
    if (typeof item !== 'string' && 'options' in item && Array.isArray(item.options)) {
      result.push(...item.options)
    } else {
      result.push(item)
    }
  }
  return result
}

const normalizeOptions = (options, disabled = false) =>
  (Array.isArray(options) ? options : []).map(option => {
    if (typeof option === 'string') {
      return disabled ? { label: option, value: option, disabled: true } : option
    }
    let isDisabled = disabled || Boolean(option.disabled)
    let normalized = isDisabled ? { ...option, disabled: true } : option
    return Array.isArray(option.options)
      ? { ...normalized, options: normalizeOptions(option.options, isDisabled) }
      : normalized
  })

const isExternalSearch = search =>
  (typeof search === 'string' && search === 'external') ||
  (typeof search === 'object' && search !== null && search.external === true)

const isGlobalSearch = search =>
  (typeof search === 'string' && search === 'global') ||
  (typeof search === 'object' && search !== null && search.global === true)

const getOptionLabel = option => (typeof option === 'string' ? option : option.label)

const isOptionDisabled = option => typeof option !== 'string' && Boolean(option.disabled)

const findOptionByLabel = (label, options) => {
  for (let item of options) {
    if (typeof item !== 'string' && 'options' in item && Array.isArray(item.options)) {
      let found = findOptionByLabel(label, item.options)
      if (found) return found
    }
    if (getOptionLabel(item).toLowerCase() === label.toLowerCase()) return item
  }
  return null
}

const findOptionByValue = (value, options) => {
  for (let item of options) {
    if (typeof item !== 'string' && 'options' in item && Array.isArray(item.options)) {
      let found = findOptionByValue(value, item.options)
      if (found) return found
    }
    if (typeof item !== 'string' && 'value' in item && item.value === value) return item
  }
  return null
}

export default defineComponent({
  name: 'CAutocomplete',
  props: {
    allowOnlyDefinedOptions: { type: Boolean, default: false },
    ariaCleanerLabel: { type: String, default: 'Clear selection' },
    ariaIndicatorLabel: {
      type: String,
      default: 'Toggle visibility of options menu'
    },
    cleaner: { type: Boolean, default: false },
    clearSearchOnSelect: { type: Boolean, default: true },
    container: { type: [Object, String], default: 'body' },
    disabled: { type: Boolean, default: false },
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    highlightOptionsOnSearch: { type: Boolean, default: false },
    id: String,
    indicator: Boolean,
    invalid: Boolean,
    label: String,
    loading: Boolean,
    name: String,
    options: { type: Array, required: true },
    optionsMaxHeight: { type: [Number, String], default: 'auto' },
    placeholder: String,
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    resetSelectionOnOptionsChange: { type: Boolean, default: false },
    search: [String, Object],
    searchNoResultsLabel: { type: [Boolean, String], default: false },
    showHints: { type: Boolean, default: false },
    size: String,
    teleport: { type: Boolean, default: false },
    text: String,
    tooltipFeedback: Boolean,
    valid: Boolean,
    modelValue: [Number, String],
    value: [Number, String],
    virtualScroller: { type: Boolean, default: false },
    visible: { type: Boolean, default: false },
    visibleItems: { type: Number, default: 10 }
  },
  emits: ['change', 'input', 'hide', 'show', 'update:modelValue'],
  setup(props, { emit, attrs, slots }) {
    const rootRef = ref()
    const dropdownRef = ref()
    const inputGroupRef = ref()
    const inputRef = ref()
    const hintRef = ref()
    const hintValue = ref()
    const searchValue = ref('')
    const selectedValue = ref(null)
    const isVisible = ref(props.visible)
    const id = props.id ?? useId()
    let popperInstance = null

    const normalizedOptions = computed(() => normalizeOptions(props.options))
    const filteredOptions = computed(() =>
      isExternalSearch(props.search) ? normalizedOptions.value : filterOptions(normalizedOptions.value, searchValue.value)
    )
    const popperOptions = computed(() => ({
      placement: 'bottom-start',
      modifiers: [
        { name: 'preventOverflow', options: { boundary: 'clippingParents' } },
        { name: 'offset', options: { offset: [0, 2] } }
      ]
    }))

    const resetSelection = () => {
      if (inputRef.value) {
        inputRef.value.value = ''
      }
      searchValue.value = ''
      selectedValue.value = null
      emit('change', null)
      emit('update:modelValue', null)
    }

    const handleGlobalKeydown = event => {
      if (
        isGlobalSearch(props.search) &&
        inputRef.value &&
        (event.key.length === 1 || event.key === 'Backspace' || event.key === 'Delete')
      ) {
        inputRef.value.focus()
      }
    }

    const handleBlur = event => {
      const val = event.target.value
      if (val.length === 0) return
      const lower = val.toLowerCase()
      const matches = flattenOptions(normalizedOptions.value).filter(
        item => !isOptionDisabled(item) && getOptionLabel(item).toLowerCase() === lower
      )
      if (matches.length === 1) {
        selectOption(matches[0])
        hideDropdown()
        return
      }
      if (props.allowOnlyDefinedOptions) {
        resetSelection()
        return
      }
      hintValue.value = undefined
      emit('change', val)
    }

    const handleInput = event => {
      const val = event.target.value
      setSearchValue(val)
      if (selectedValue.value !== null) {
        emit('change', null)
        selectedValue.value = null
      }
    }

    const handleInputKeydown = event => {
      if (event.key === 'Escape') {
        hideDropdown(true)
        return
      }

      if (
        (event.key === 'Down' || event.key === 'ArrowDown') &&
        inputRef.value?.value.length === inputRef.value?.selectionStart
      ) {
        event.preventDefault()
        showDropdown()
        nextTick(() => {
          const firstOption = event.target.parentElement?.parentElement?.querySelectorAll(
            '.autocomplete-option:not(.disabled)'
          )[0]
          if (firstOption) firstOption.focus()
        })
        return
      }

      if (props.showHints && hintValue.value && event.key === 'Tab') {
        event.preventDefault()
        selectOption(hintValue.value)
        hideDropdown(true)
        return
      }

      if (event.key === 'Enter') {
        const target = event.target
        const found = findOptionByLabel(target.value, filteredOptions.value)
        if (found && !isOptionDisabled(found)) {
          selectOption(found)
        } else if (!props.allowOnlyDefinedOptions) {
          selectOption(target.value)
        }
        hideDropdown(true)
        return
      }

      if (event.key === 'Backspace' || event.key === 'Delete') {
        if (selectedValue.value !== null) {
          selectedValue.value = null
          emit('change', null)
        }
        return
      }
    }

    const handleWindowKeyup = event => {
      if (event.key === 'Escape') {
        hideDropdown()
      }
      if (rootRef.value && !rootRef.value.contains(event.target)) {
        hideDropdown()
      }
    }

    const handleWindowMouseup = event => {
      if (!rootRef.value || !rootRef.value.contains(event.target)) {
        hideDropdown()
      }
    }

    const handleOptionClick = option => {
      selectOption(option)
      hideDropdown(true)
    }

    const setSearchValue = value => {
      emit('input', value)
      searchValue.value = value
    }

    const selectOption = option => {
      if (inputRef.value) {
        inputRef.value.value = option ? getOptionLabel(option) : ''
      }
      selectedValue.value = option ?? null
      emit('change', option ?? null)
      if (typeof option === 'string') {
        emit('update:modelValue', option)
      } else if (option && typeof option === 'object') {
        emit('update:modelValue', option.value)
      } else {
        emit('update:modelValue', null)
      }

      if (props.clearSearchOnSelect) {
        setSearchValue('')
      } else {
        hintValue.value = undefined
      }
    }

    const showDropdown = () => {
      if (
        !props.disabled &&
        !props.readOnly &&
        !isVisible.value &&
        (isExternalSearch(props.search) || filteredOptions.value.length !== 0 || props.searchNoResultsLabel !== false)
      ) {
        if (props.teleport && dropdownRef.value && inputGroupRef.value) {
          dropdownRef.value.style.minWidth = `${inputGroupRef.value.offsetWidth}px`
        }
        isVisible.value = true
        emit('show')
        window.addEventListener('mouseup', handleWindowMouseup)
        window.addEventListener('keyup', handleWindowKeyup)
        if (inputGroupRef.value && dropdownRef.value) {
          popperInstance = createPopper(inputGroupRef.value, dropdownRef.value, popperOptions.value)
        }
        nextTick(() => {
          inputRef.value?.focus()
        })
      }
    }

    const hideDropdown = (refocus = false) => {
      isVisible.value = false
      emit('hide')
      window.removeEventListener('mouseup', handleWindowMouseup)
      window.removeEventListener('keyup', handleWindowKeyup)
      if (popperInstance) {
        popperInstance.destroy()
        popperInstance = null
      }
      if (refocus === true) {
        nextTick(() => {
          inputRef.value?.focus()
        })
      }
    }

    watch(
      () => props.options,
      () => {
        if (props.resetSelectionOnOptionsChange) {
          resetSelection()
        }
      }
    )

    const syncValue = () => {
      if (!inputRef.value) return
      const val = props.modelValue ?? props.value
      if (typeof val === 'string' || typeof val === 'number') {
        const found = findOptionByValue(val, normalizedOptions.value)
        if (found) {
          selectOption(found)
          return
        }
        if (typeof val === 'string') {
          const foundByLabel = findOptionByLabel(val, normalizedOptions.value)
          if (foundByLabel) {
            selectOption(foundByLabel)
            return
          }
          if (!props.allowOnlyDefinedOptions) {
            selectOption(val)
          }
        }
        return
      }

      const selectedItem = flattenOptions(filteredOptions.value).find(
        item => typeof item !== 'string' && item.selected === true
      )
      if (selectedItem) {
        selectOption(selectedItem)
      }
    }

    onMounted(() => {
      syncValue()
    })

    watch(
      () => [props.options, props.value, props.modelValue],
      () => {
        syncValue()
      }
    )

    watch(
      () => [filteredOptions.value, searchValue.value, props.showHints],
      () => {
        if (!props.showHints) return
        const hint =
          searchValue.value.length > 0
            ? filteredOptions.value.find(
                item => !isOptionDisabled(item) && getOptionLabel(item).toLowerCase().startsWith(searchValue.value.toLowerCase())
              )
            : undefined
        hintValue.value = hint
      }
    )

    watch(
      () => filteredOptions.value,
      () => {
        if (!props.searchNoResultsLabel && searchValue.value !== '' && filteredOptions.value.length === 0) {
          if (isVisible.value) {
            hideDropdown()
          }
          return
        }
        if (searchValue.value.length > 0) {
          showDropdown()
        }
      }
    )

    watch(
      () => props.visible,
      val => {
        if (val) {
          showDropdown()
        } else {
          hideDropdown()
        }
      }
    )

    onUnmounted(() => {
      window.removeEventListener('mouseup', handleWindowMouseup)
      window.removeEventListener('keyup', handleWindowKeyup)
      if (popperInstance) {
        popperInstance.destroy()
      }
    })

    return () =>
      h(
        CFormControlWrapper,
        {
          ...(typeof attrs['aria-describedby'] === 'string' && {
            describedby: attrs['aria-describedby']
          }),
          feedback: props.feedback,
          feedbackInvalid: props.feedbackInvalid,
          feedbackValid: props.feedbackValid,
          id: id,
          invalid: props.invalid,
          label: props.label,
          text: props.text,
          tooltipFeedback: props.tooltipFeedback,
          valid: props.valid
        },
        () =>
          h(
            'div',
            {
              class: [
                'autocomplete',
                {
                  [`autocomplete-${props.size}`]: props.size,
                  disabled: props.disabled,
                  'is-invalid': props.invalid,
                  'is-valid': props.valid,
                  show: isVisible.value
                }
              ],
              onKeydown: handleGlobalKeydown,
              ref: rootRef
            },
            [
              h(
                'div',
                {
                  class: 'autocomplete-input-group',
                  onClick: () => showDropdown(),
                  ref: inputGroupRef
                },
                [
                  props.showHints &&
                    searchValue.value !== '' &&
                    h('input', {
                      class: 'autocomplete-input autocomplete-input-hint',
                      id: `hint-${id}`,
                      autocomplete: 'off',
                      readonly: true,
                      tabindex: -1,
                      'aria-hidden': 'true',
                      value: hintValue.value
                        ? `${searchValue.value}${getOptionLabel(hintValue.value).slice(searchValue.value.length)}`
                        : '',
                      ref: hintRef
                    }),
                  h('input', {
                    type: 'text',
                    class: 'autocomplete-input',
                    disabled: props.disabled,
                    id: id,
                    name: props.name,
                    onBlur: handleBlur,
                    onInput: handleInput,
                    onKeydown: handleInputKeydown,
                    placeholder: props.placeholder,
                    autocomplete: 'off',
                    required: props.required,
                    'aria-autocomplete': 'list',
                    'aria-expanded': isVisible.value,
                    'aria-haspopup': 'listbox',
                    'aria-controls': `autocomplete-listbox-${id}`,
                    ...(props.teleport && {
                      'aria-owns': `autocomplete-listbox-${id}`
                    }),
                    readonly: props.readOnly,
                    role: 'combobox',
                    ref: inputRef
                  }),
                  (props.cleaner || props.indicator) &&
                    h('div', { class: 'autocomplete-buttons' }, [
                      !props.disabled &&
                        !props.readOnly &&
                        props.cleaner &&
                        selectedValue.value &&
                        h('button', {
                          type: 'button',
                          class: 'autocomplete-cleaner',
                          'aria-label': props.ariaCleanerLabel,
                          onClick: event => {
                            event.preventDefault()
                            event.stopPropagation()
                            resetSelection()
                          }
                        }),
                      props.indicator &&
                        h('button', {
                          type: 'button',
                          class: 'autocomplete-indicator',
                          'aria-label': props.ariaIndicatorLabel,
                          disabled:
                            !(props.searchNoResultsLabel || filteredOptions.value.length > 0) &&
                            !isExternalSearch(props.search),
                          onClick: event => {
                            event.preventDefault()
                            event.stopPropagation()
                            isVisible.value ? hideDropdown(true) : showDropdown()
                          }
                        })
                    ])
                ]
              ),
              h(
                CConditionalTeleport,
                {
                  container: props.container,
                  teleport: props.teleport
                },
                {
                  default: () =>
                    h(
                      'div',
                      {
                        class: [
                          'autocomplete-dropdown',
                          { show: props.teleport && isVisible.value }
                        ],
                        id: `autocomplete-listbox-${id}`,
                        role: 'listbox',
                        'aria-labelledby': id,
                        ref: dropdownRef
                      },
                      [
                        h(CAutocompleteOptions, {
                          highlightOptionsOnSearch: props.highlightOptionsOnSearch,
                          loading: props.loading,
                          onOptionClick: option => !props.disabled && !props.readOnly && handleOptionClick(option),
                          options: filteredOptions.value,
                          optionsMaxHeight: props.optionsMaxHeight,
                          scopedSlots: slots,
                          searchNoResultsLabel: props.searchNoResultsLabel,
                          searchValue: searchValue.value,
                          selected: selectedValue.value,
                          virtualScroller: props.virtualScroller,
                          visible: isVisible.value,
                          visibleItems: props.visibleItems
                        })
                      ]
                    )
                }
              )
            ]
          )
      )
  }
})
</script>
