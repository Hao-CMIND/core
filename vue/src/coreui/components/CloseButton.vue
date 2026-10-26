<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCloseButton',
  props: {
    ariaLabel: { type: String, default: 'Close' },
    dark: Boolean,
    disabled: Boolean,
    white: Boolean
  },
  emits: ['click'],
  setup(props, { emit }) {
    const handleClick = () => {
      if (!props.disabled) {
        emit('click')
      }
    }

    return () =>
      h('button', {
        type: 'button',
        class: ['btn', 'btn-close', { 'btn-close-white': props.white }, props.disabled],
        'aria-label': props.ariaLabel,
        disabled: props.disabled,
        ...(props.dark && { 'data-theme': 'dark' }),
        onClick: handleClick
      })
  }
})
</script>
