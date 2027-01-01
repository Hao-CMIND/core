<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardText',
  props: {
    as: { type: String, default: 'p' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'card-text' }, slots.default && slots.default())
  }
})
</script>
