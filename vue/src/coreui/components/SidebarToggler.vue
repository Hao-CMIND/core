<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CSidebarToggler',
  setup(props, { slots }) {
    return () =>
      h(
        'button',
        {
          class: 'sidebar-toggler',
          type: 'button',
          'aria-label': 'Toggle navigation',
        },
        slots.default && slots.default()
      )
  },
})
</script>
