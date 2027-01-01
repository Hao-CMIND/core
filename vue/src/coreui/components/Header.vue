<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CHeader',
  props: {
    as: {
      type: String,
      default: 'div',
    },
    container: {
      type: [Boolean, String],
      validator: (value) =>
        typeof value === 'boolean' || ['sm', 'md', 'lg', 'xl', 'xxl', 'fluid'].includes(value),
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
            'header',
            {
              [`header-${props.position}`]: props.position,
            },
          ],
        },
        props.container
          ? h(
              'div',
              {
                class: `container${props.container === true ? '' : `-${props.container}`}`,
              },
              slots.default && slots.default(),
            )
          : slots.default && slots.default(),
      )
  },
})
</script>
