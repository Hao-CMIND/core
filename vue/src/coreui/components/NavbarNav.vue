<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CNavbarNav',
  props: {
    as: { type: String, default: 'ul' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'navbar-nav', role: 'navigation' }, slots.default && slots.default())
  }
})
</script>
