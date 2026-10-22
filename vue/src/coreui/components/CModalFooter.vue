<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CModalFooter',
  setup(props, { slots }) {
    return () => h('div', { class: 'modal-footer' }, slots.default && slots.default())
  }
})
</script>
