<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CNavbarText',
  setup(props, { slots }) {
    return () =>
      h(
        'span',
        {
          class: 'navbar-text',
        },
        slots.default && slots.default(),
      )
  },
})
</script>
