<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CHeaderBrand',
  props: {
    as: {
      type: String,
      default: 'a',
    },
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: 'header-brand',
        },
        slots.default && slots.default(),
      )
  },
})
</script>
