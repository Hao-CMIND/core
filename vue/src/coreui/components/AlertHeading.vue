<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CAlertHeading',
  props: {
    as: {
      type: String,
      default: 'h4',
    },
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: 'alert-heading',
        },
        slots,
      )
  },
})
</script>
