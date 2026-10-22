<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CModalBody',
  setup(props, { slots }) {
    return () => h('div', { class: 'modal-body' }, slots.default && slots.default())
  }
})
</script>
