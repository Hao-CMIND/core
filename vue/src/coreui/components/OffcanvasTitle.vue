<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'COffcanvasTitle',
  props: {
    as: { type: String, default: 'h5' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'offcanvas-title' }, slots.default && slots.default())
  }
})
</script>
