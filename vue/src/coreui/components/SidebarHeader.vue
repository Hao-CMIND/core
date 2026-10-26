<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CSidebarHeader',
  setup(props, { slots }) {
    return () => h('div', { class: 'sidebar-header' }, slots.default && slots.default())
  }
})
</script>
