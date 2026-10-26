<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'COffcanvasBody',
  setup(props, { slots }) {
    return () => h('div', { class: 'offcanvas-body' }, slots.default && slots.default())
  }
})
</script>
