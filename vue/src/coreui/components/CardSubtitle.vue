<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardSubtitle',
  props: {
    as: { type: String, default: 'h6' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'card-subtitle' }, slots.default && slots.default())
  }
})
</script>
