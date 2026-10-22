<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CHeaderNav',
  props: {
    as: {
      type: String,
      default: 'ul',
    },
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: 'header-nav',
          role: 'navigation',
        },
        slots.default && slots.default(),
      )
  },
})
</script>
