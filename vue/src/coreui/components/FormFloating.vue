<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CFormFloating',
  setup(props, { slots }) {
    return () => h('div', { class: 'form-floating' }, slots.default && slots.default())
  }
})
</script>
