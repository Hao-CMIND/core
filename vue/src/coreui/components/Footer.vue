<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CFooter',
  props: {
    as: {
      type: String,
      default: 'div',
    },
    position: {
      type: String,
      validator: (value) => ['fixed', 'sticky'].includes(value),
    },
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: [
            'footer',
            {
              [`footer-${props.position}`]: props.position,
            },
          ],
        },
        slots.default && slots.default(),
      )
  },
})
</script>
