<script>
import { defineComponent, h } from 'vue'
import CElementCover from './CElementCover.vue'
import CVirtualScroller from './CVirtualScroller.vue'
import { getNextSibling, getPreviousSibling } from '../utils/getPreviousSibling.js'

const isOptionDisabled = option => typeof option !== 'string' && Boolean(option.disabled)

const isOptionSelected = (option, selected) => {
  if (!selected) return false
  if (typeof option === 'string' && typeof selected === 'string') {
    return selected === option
  }
  return typeof option !== 'string' && typeof selected !== 'string' && selected.label === option.label
}

const getOptionLabel = option => (typeof option === 'string' ? option : option.label)

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;'
}

const escapeHTML = str => String(str).replaceAll(/[&<>"']/g, match => HTML_ESCAPE_MAP[match])

const escapeRegExp = str => String(str).replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)

const highlightMatch = (label, search) => {
  if (!search) return escapeHTML(label)
  const regex = new RegExp(`(${escapeRegExp(search)})`, 'gi')
  return String(label)
    .split(regex)
    .map((part, index) => (index % 2 === 0 ? escapeHTML(part) : `<strong>${escapeHTML(part)}</strong>`))
    .join('')
}

export default defineComponent({
  name: 'CAutocompleteOptions',
  props: {
    highlightOptionsOnSearch: Boolean,
    loading: Boolean,
    options: {
      type: Array,
      required: true
    },
    optionsMaxHeight: [Number, String],
    scopedSlots: Object,
    searchNoResultsLabel: [Boolean, String],
    searchValue: String,
    selected: [Object, String, null],
    virtualScroller: Boolean,
    visible: Boolean,
    visibleItems: {
      type: Number,
      default: 10
    }
  },
  emits: ['optionClick'],
  setup(props, { emit }) {
    const handleKeydown = (event, option) => {
      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault()
        if (!isOptionDisabled(option)) {
          emit('optionClick', option)
        }
      }

      if (event.key === 'Down' || event.key === 'ArrowDown') {
        event.preventDefault()
        const target = event.target
        const next = getNextSibling(target, '.autocomplete-option:not(.disabled):not(:disabled)')
        if (next) next.focus()
      }

      if (event.key === 'Up' || event.key === 'ArrowUp') {
        event.preventDefault()
        const target = event.target
        const prev = getPreviousSibling(target, '.autocomplete-option:not(.disabled):not(:disabled)')
        if (prev) prev.focus()
      }

      if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault()
        const container = event.target.closest('.autocomplete-options')
        if (!container) return
        const isHome = event.key === 'Home'
        const focusEdge = () => {
          const items = container.querySelectorAll('.autocomplete-option:not(.disabled):not(:disabled)')
          if (items.length > 0) {
            items[isHome ? 0 : items.length - 1].focus()
          }
        }

        if (props.virtualScroller) {
          container.scrollTop = isHome ? 0 : container.scrollHeight
          requestAnimationFrame(() => requestAnimationFrame(focusEdge))
          return
        }

        focusEdge()
      }
    }

    const renderOption = (option, index) =>
      h(
        'div',
        {
          class: [
            'autocomplete-option',
            {
              disabled: isOptionDisabled(option),
              selected: isOptionSelected(option, props.selected || null)
            }
          ],
          key: index,
          onClick: () => !isOptionDisabled(option) && emit('optionClick', option),
          onKeydown: event => handleKeydown(event, option),
          onMousedown: event => event.preventDefault(),
          role: 'option',
          'aria-selected': isOptionSelected(option, props.selected || null) ? 'true' : 'false',
          ...(isOptionDisabled(option) && { 'aria-disabled': 'true' }),
          tabindex: isOptionDisabled(option) ? -1 : 0,
          ...(props.highlightOptionsOnSearch &&
            !props.scopedSlots?.options && {
              innerHTML: highlightMatch(getOptionLabel(option), props.searchValue)
            })
        },
        props.highlightOptionsOnSearch
          ? undefined
          : props.scopedSlots && props.scopedSlots.options
            ? h(props.scopedSlots.options, { option })
            : getOptionLabel(option)
      )

    const renderOptions = options =>
      options.length === 0 && props.searchNoResultsLabel
        ? h('div', { class: 'autocomplete-options-empty', role: 'status' }, props.searchNoResultsLabel)
        : options.map((item, index) =>
            typeof item !== 'string' && 'options' in item
              ? h('div', { key: index }, [
                  h(
                    'div',
                    { class: ['autocomplete-optgroup-label', { disabled: item.disabled }] },
                    [
                      props.scopedSlots && props.scopedSlots['options-groups']
                        ? h(props.scopedSlots['options-groups'], { option: item })
                        : item.label
                    ]
                  ),
                  ...(item.options?.map((subOpt, subIndex) => renderOption(subOpt, subIndex)) || [])
                ])
              : renderOption(item, index)
          )

    return () => [
      props.visible && props.virtualScroller && props.options.length > 0
        ? h(
            CVirtualScroller,
            { class: 'autocomplete-options', visibleItems: props.visibleItems },
            { default: () => renderOptions(props.options) }
          )
        : h(
            'div',
            {
              class: 'autocomplete-options',
              ...(props.optionsMaxHeight !== 'auto' && {
                style: { maxHeight: props.optionsMaxHeight, overflow: 'scroll' }
              })
            },
            renderOptions(props.options)
          ),
      props.loading && h(CElementCover)
    ]
  }
})
</script>
