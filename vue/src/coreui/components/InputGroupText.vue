<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CInputGroupText',
  props: {
    as: { type: String, default: 'span' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'input-group-text' }, slots.default && slots.default())
  }
})
</script>
