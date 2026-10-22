<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CMultiSelectSelection',
  props: {
    ariaTagDeleteLabel: { type: String, default: 'Remove' },
    disabled: Boolean,
    multiple: { type: Boolean, default: true },
    placeholder: String,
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
    selected: { type: Array, default: () => [] },
    selectionType: {
      type: String,
      default: 'tags',
      validator: val => ['counter', 'tags', 'text'].includes(val)
    },
    selectionTypeCounterText: { type: String, default: 'item(s) selected' }
  },
  emits: ['remove'],
  setup(props, { emit, slots }) {
    const handleRemove = item => {
      emit('remove', item)
    }

    return () =>
      h(
        'div',
        {
          class: [
            'form-multi-select-selection',
            {
              'form-multi-select-selection-tags': props.multiple && props.selectionType === 'tags'
            }
          ],
          'aria-live': 'polite'
        },
        [
          props.multiple &&
            props.selectionType === 'counter' &&
            !props.search &&
            props.selected.length === 0 &&
            props.placeholder,
          props.multiple &&
            props.selectionType === 'counter' &&
            !props.search &&
            props.selected.length > 0 &&
            `${props.selected.length} ${props.selectionTypeCounterText}`,
          props.multiple &&
            props.selectionType === 'tags' &&
            props.selected.map(item => {
              if (props.selectionType === 'tags') {
                return h('span', { class: 'form-multi-select-tag' }, [
                  item.label,
                  !props.disabled &&
                    !item.disabled &&
                    h('button', {
                      class: 'form-multi-select-tag-delete',
                      type: 'button',
                      ariaLabel: `${props.ariaTagDeleteLabel} ${item.label}`.trim(),
                      onClick: () => handleRemove(item)
                    })
                ])
              }
            }),
          props.multiple &&
            props.selectionType === 'text' &&
            props.selected.map((item, index) =>
              h('span', `${item.label}${index === props.selected.length - 1 ? '' : ','}\u00A0`)
            ),
          !props.multiple && !props.search && props.selected.map(item => item.label)[0],
          slots.default && slots.default()
        ]
      )
  }
})
</script>
