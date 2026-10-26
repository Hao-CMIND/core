<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardBody',
  setup(props, { slots }) {
    return () => h('div', { class: 'card-body' }, slots.default && slots.default())
  }
})
</script>
