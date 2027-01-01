<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardImageOverlay',
  setup(props, { slots }) {
    return () => h('div', { class: 'card-img-overlay' }, slots.default && slots.default())
  },
})
</script>
