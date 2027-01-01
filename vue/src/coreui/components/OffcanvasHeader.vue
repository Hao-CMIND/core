<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'COffcanvasHeader',
  setup(props, { slots }) {
    return () => h('div', { class: 'offcanvas-header' }, slots.default && slots.default())
  }
})
</script>
