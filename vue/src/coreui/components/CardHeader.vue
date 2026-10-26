<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardHeader',
  props: {
    as: { type: String, default: 'div' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'card-header' }, slots.default && slots.default())
  }
})
</script>
