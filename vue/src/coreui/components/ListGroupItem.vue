<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CListGroupItem',
  props: {
    active: Boolean,
    as: { type: String, default: 'li' },
    color: colorPropOptions,
    disabled: Boolean
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: [
            'list-group-item',
            {
              [`list-group-item-${props.color}`]: props.color,
              'list-group-item-action': props.as === 'a' || props.as === 'button',
              active: props.active,
              disabled: props.disabled
            }
          ],
          ...((props.as === 'a' || props.as === 'button') && {
            active: props.active,
            disabled: props.disabled
          }),
          ...(props.active && { 'aria-current': true }),
          ...(props.disabled && { 'aria-disabled': true })
        },
        slots.default && slots.default()
      )
  }
})
</script>
