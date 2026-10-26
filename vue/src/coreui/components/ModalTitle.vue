<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CModalTitle',
  props: {
    as: { type: String, default: 'h5' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'modal-title' }, slots.default && slots.default())
  }
})
</script>
