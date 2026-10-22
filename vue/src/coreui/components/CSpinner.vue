<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CSpinner',
  props: {
    as: { type: String, default: 'div' },
    color: {
      type: String,
      validator: value => ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'dark', 'light'].includes(value)
    },
    size: { type: String, validator: value => value === 'sm' },
    variant: {
      type: String,
      default: 'border',
      validator: value => ['border', 'grow'].includes(value)
    },
    visuallyHiddenLabel: { type: String, default: 'Loading...' }
  },
  setup(props) {
    return () =>
      h(
        props.as,
        {
          class: [
            `spinner-${props.variant}`,
            {
              [`spinner-${props.variant}-${props.size}`]: props.size,
              [`text-${props.color}`]: props.color
            }
          ],
          role: 'status'
        },
        h('span', { class: ['visually-hidden'] }, props.visuallyHiddenLabel)
      )
  }
})
</script>
