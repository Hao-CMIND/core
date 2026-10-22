<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardFooter',
  setup(props, { slots }) {
    return () => h('div', { class: 'card-footer' }, slots.default && slots.default())
  }
})
</script>
