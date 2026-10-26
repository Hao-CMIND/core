<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CTableRow',
  props: {
    active: Boolean,
    align: {
      type: String,
      validator: value => ['bottom', 'middle', 'top'].includes(value)
    },
    color: colorPropOptions
  },
  setup(props, { slots }) {
    return () =>
      h(
        'tr',
        {
          class: [
            {
              [`align-${props.align}`]: props.align,
              'table-active': props.active,
              [`table-${props.color}`]: props.color
            }
          ]
        },
        slots.default && slots.default()
      )
  }
})
</script>
