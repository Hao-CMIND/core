<script>
import { defineComponent, h } from 'vue'
import CElementCover from './CElementCover.vue'
import CVirtualScroller from './CVirtualScroller.vue'
import { getNextSibling, getPreviousSibling } from '../utils/getPreviousSibling.js'

export default defineComponent({
  name: 'CMultiSelectOptions',
  props: {
    loading: Boolean,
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
    scopedSlots: Object,
    searchNoResultsLabel: { type: String, default: 'no items' },
    selected: { type: Array, default: () => [] },
    virtualScroller: Boolean,
    visibleItems: { type: Number, default: 10 }
  },
  emits: ['groupClick', 'optionClick'],
  setup(props, { emit }) {
    const handleHomeEndKeydown = event => {
      if (event.key !== 'Home' && event.key !== 'End') return
      event.preventDefault()
      const container = event.target.closest('.form-multi-select-options')
      if (!container) return
      const isHome = event.key === 'Home'
      const focusEdge = () => {
        const items = container.querySelectorAll('.form-multi-select-option:not(.disabled)')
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

    const handleOptionKeydown = (event, option) => {
      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault()
        if (!option.disabled) {
          handleOptionClick(option)
        }
        return
      }

      if (event.key === 'Down' || event.key === 'ArrowDown') {
        event.preventDefault()
        const next = getNextSibling(event.target, '.form-multi-select-option:not(.disabled)')
        if (next) next.focus()
      }

      if (event.key === 'Up' || event.key === 'ArrowUp') {
        event.preventDefault()
        const prev = getPreviousSibling(event.target, '.form-multi-select-option:not(.disabled)')
        if (prev) prev.focus()
      }

      handleHomeEndKeydown(event)
    }

    const handleGroupKeydown = (event, group) => {
      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault()
        emit('groupClick', group)
        return
      }

      if (event.key === 'Down' || event.key === 'ArrowDown') {
        event.preventDefault()
        const next = getNextSibling(event.target, '.form-multi-select-option:not(.disabled)')
        if (next) next.focus()
      }

      if (event.key === 'Up' || event.key === 'ArrowUp') {
        event.preventDefault()
        const prev = getPreviousSibling(event.target, '.form-multi-select-option:not(.disabled)')
        if (prev) prev.focus()
      }

      handleHomeEndKeydown(event)
    }

    const getGroupCheckState = group => {
      const enabled = (group.options ?? []).filter(item => !item.disabled)
      const selectedCount = enabled.filter(item => props.selected.some(sel => sel.value === item.value)).length
      if (enabled.length > 0 && selectedCount >= enabled.length) return 'all'
      if (selectedCount === 0) return 'none'
      return 'indeterminate'
    }

    const handleOptionClick = option => {
      emit('optionClick', option)
    }

    const handleGroupClick = group => {
      emit('groupClick', group)
    }

    const renderOptions = options =>
      options.length > 0
        ? options.map(item =>
            'value' in item
              ? h(
                  'div',
                  {
                    class: [
                      'form-multi-select-option',
                      {
                        'form-multi-select-option-with-checkbox': props.optionsStyle === 'checkbox',
                        'form-multi-selected': props.selected.some(sel => sel.value === item.value),
                        disabled: item.disabled
                      }
                    ],
                    onClick: () => !item.disabled && handleOptionClick(item),
                    onKeydown: event => handleOptionKeydown(event, item),
                    tabindex: item.disabled ? -1 : 0,
                    role: 'option',
                    ...(item.disabled && { 'aria-disabled': 'true' }),
                    'aria-selected': props.selected.some(sel => sel.value === item.value)
                  },
                  props.scopedSlots && props.scopedSlots.options
                    ? h(props.scopedSlots.options, { option: item })
                    : item.label
                )
              : [
                  h(
                    'div',
                    {
                      class: [
                        'form-multi-select-optgroup-label',
                        {
                          disabled: item.disabled,
                          'form-multi-select-optgroup-label-with-checkbox':
                            !item.disabled && props.optionsGroupsSelectable && props.optionsGroupsStyle === 'checkbox',
                          'form-multi-selected':
                            !item.disabled &&
                            props.optionsGroupsSelectable &&
                            props.optionsGroupsStyle === 'checkbox' &&
                            getGroupCheckState(item) === 'all',
                          'form-multi-select-indeterminate':
                            !item.disabled &&
                            props.optionsGroupsSelectable &&
                            props.optionsGroupsStyle === 'checkbox' &&
                            getGroupCheckState(item) === 'indeterminate'
                        }
                      ],
                      ...(!item.disabled &&
                        props.optionsGroupsSelectable &&
                        props.optionsGroupsStyle === 'checkbox' && {
                          onClick: () => handleGroupClick(item),
                          onKeydown: event => handleGroupKeydown(event, item),
                          tabindex: 0,
                          role: 'button'
                        })
                    },
                    props.scopedSlots && props.scopedSlots['options-groups']
                      ? h(props.scopedSlots['options-groups'], { option: item })
                      : item.label
                  )
                ]
          )
        : h('div', { class: 'form-multi-select-options-empty', role: 'status' }, props.searchNoResultsLabel)

    return () => [
      props.virtualScroller
        ? h(
            CVirtualScroller,
            { class: 'form-multi-select-options', visibleItems: props.visibleItems },
            { default: () => renderOptions(props.options) }
          )
        : h(
            'div',
            {
              class: 'form-multi-select-options',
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
