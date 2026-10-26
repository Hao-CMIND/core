<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CNavbar',
  props: {
    as: { type: String, default: 'nav' },
    color: colorPropOptions,
    colorScheme: {
      type: String,
      validator: value => ['dark', 'light'].includes(value)
    },
    container: {
      type: [Boolean, String],
      validator: value => typeof value === 'boolean' || ['sm', 'md', 'lg', 'xl', 'xxl', 'fluid'].includes(value)
    },
    expand: {
      type: [Boolean, String],
      validator: value => typeof value === 'boolean' || ['sm', 'md', 'lg', 'xl', 'xxl'].includes(value)
    },
    placement: {
      type: String,
      validator: value => ['fixed-top', 'fixed-bottom', 'sticky-top'].includes(value)
    }
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: [
            'navbar',
            {
              [`bg-${props.color}`]: props.color,
              [typeof props.expand === 'boolean' ? 'navbar-expand' : `navbar-expand-${props.expand}`]: props.expand
            },
            props.placement
          ],
          ...(props.colorScheme && { 'data-theme': props.colorScheme })
        },
        props.container
          ? h(
              'div',
              { class: [`container${props.container === true ? '' : '-' + props.container}`] },
              slots.default && slots.default()
            )
          : slots.default && slots.default()
      )
  }
})
</script>
