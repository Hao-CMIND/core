<script>
import { defineComponent, h, inject } from 'vue'

export default defineComponent({
  name: 'CTab',
  props: {
    disabled: Boolean,
    itemKey: { type: [Number, String], required: true }
  },
  setup(props, { slots }) {
    const activeItemKey = inject('activeItemKey')
    // Quirk: `id` is a plain string provided by CTabs (useId), not a ref
    const id = inject('id')
    const setActiveItemKey = inject('setActiveItemKey')

    const isActive = () => props.itemKey === activeItemKey.value

    return () =>
      h(
        'button',
        {
          class: ['nav-link', { active: isActive() }],
          id: `${props.itemKey}-tab-${id}`,
          role: 'tab',
          tabindex: isActive() ? 0 : -1,
          type: 'button',
          'aria-controls': `${props.itemKey}-tab-panel-${id}`,
          'aria-selected': isActive(),
          disabled: props.disabled,
          onClick: () => setActiveItemKey(props.itemKey),
          onFocus: () => setActiveItemKey(props.itemKey)
        },
        slots.default && slots.default()
      )
  }
})
</script>
