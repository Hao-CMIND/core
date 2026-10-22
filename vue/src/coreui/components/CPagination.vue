<script>
import { defineComponent, h } from 'vue'
export default defineComponent({
  name: 'CPagination',
  props: {
    align: {
      type: String,
      validator: value => {
        return ['start', 'center', 'end'].includes(value)
      }
    },
    size: {
      type: String,
      validator: value => {
        return ['sm', 'lg'].includes(value)
      }
    }
  },
  setup(props, { slots }) {
    return () =>
      h(
        'nav',
        {},
        h(
          'ul',
          {
            class: [
              'pagination',
              {
                [`justify-content-${props.align}`]: props.align,
                [`pagination-${props.size}`]: props.size
              }
            ]
          },
          slots.default && slots.default()
        )
      )
  }
})
</script>
