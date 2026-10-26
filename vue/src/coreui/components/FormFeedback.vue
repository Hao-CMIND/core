<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CFormFeedback',
  props: {
    as: { type: String, default: 'div' },
    invalid: Boolean,
    tooltip: Boolean,
    valid: Boolean
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: [
            {
              [`invalid-${props.tooltip ? 'tooltip' : 'feedback'}`]: props.invalid,
              [`valid-${props.tooltip ? 'tooltip' : 'feedback'}`]: props.valid
            }
          ]
        },
        slots.default && slots.default()
      )
  }
})
</script>
