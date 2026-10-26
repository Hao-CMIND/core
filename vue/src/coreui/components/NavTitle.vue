<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CNavTitle',
  props: {
    as: { type: String, default: 'li' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'nav-title' }, slots.default && slots.default())
  }
})
</script>
