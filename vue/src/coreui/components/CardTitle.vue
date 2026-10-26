<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardTitle',
  props: {
    as: { type: String, default: 'h5' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'card-title' }, slots.default && slots.default())
  }
})
</script>
