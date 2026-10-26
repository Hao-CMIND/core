<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CToastBody',
  setup(props, { slots }) {
    return () => h('div', { class: 'toast-body' }, slots.default && slots.default())
  }
})
</script>
