<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CFormLabel',
  props: {
    customClassName: [Array, String]
  },
  setup(props, { slots }) {
    return () => h('label', { class: props.customClassName ?? 'form-label' }, slots.default && slots.default())
  }
})
</script>
