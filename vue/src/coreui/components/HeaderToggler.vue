<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CHeaderToggler',
  setup(props, { slots }) {
    return () =>
      h(
        'button',
        {
          class: 'header-toggler',
          type: 'button',
          'aria-label': 'Toggle navigation',
        },
        slots.default
          ? slots.default()
          : h('span', {
              class: ['header-toggler-icon'],
            }),
      )
  },
})
</script>
