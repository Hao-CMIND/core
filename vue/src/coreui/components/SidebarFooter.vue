<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CSidebarFooter',
  setup(props, { slots }) {
    return () => h('div', { class: 'sidebar-footer' }, slots.default && slots.default())
  }
})
</script>
