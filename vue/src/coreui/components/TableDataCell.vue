<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CTableDataCell',
  props: {
    active: Boolean,
    align: {
      type: String,
      validator: value => ['bottom', 'middle', 'top'].includes(value)
    },
    color: colorPropOptions,
    scope: String
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.scope ? 'th' : 'td',
        {
          class: [
            {
              [`align-${props.align}`]: props.align,
              'table-active': props.active,
              [`table-${props.color}`]: props.color
            }
          ],
          ...(props.scope && { scope: props.scope })
        },
        slots.default && slots.default()
      )
  }
})
</script>
