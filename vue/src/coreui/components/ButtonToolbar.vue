<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CButtonToolbar',
  setup(props, { slots }) {
    return () => h('div', { class: 'btn-toolbar' }, slots.default && slots.default())
  }
})
</script>
