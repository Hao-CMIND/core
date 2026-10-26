<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CTabContent',
  setup(props, { slots }) {
    return () => h('div', { class: 'tab-content' }, slots.default && slots.default())
  }
})
</script>
