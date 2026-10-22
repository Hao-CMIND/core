<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CButtonGroup',
  props: {
    size: { type: String, validator: value => ['sm', 'lg'].includes(value) },
    vertical: Boolean
  },
  setup(props, { slots }) {
    return () =>
      h(
        'div',
        {
          class: [props.vertical ? 'btn-group-vertical' : 'btn-group', { [`btn-group-${props.size}`]: props.size }]
        },
        slots.default && slots.default()
      )
  }
})
</script>
