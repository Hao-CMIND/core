<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CLink',
  props: {
    active: Boolean,
    as: { type: String, default: 'a' },
    disabled: Boolean,
    href: String
  },
  emits: ['click'],
  setup(props, { slots, emit }) {
    const handleClick = event => {
      emit('click', props.href)
      if (props.href === '' || props.href === '#') {
        event.preventDefault()
      }
    }

    return () =>
      h(
        props.as,
        {
          class: [{ active: props.active, disabled: props.disabled }],
          ...(props.active && { 'aria-current': 'page' }),
          ...(props.as === 'a' && props.disabled && { 'aria-disabled': true, tabIndex: -1 }),
          ...((props.as === 'a' || props.as === 'button') && { onClick: handleClick }),
          href: props.href
        },
        slots.default && slots.default()
      )
  }
})
</script>
