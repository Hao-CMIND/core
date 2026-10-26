<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CFormText',
  props: {
    as: {
      type: String,
      default: 'div'
    }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'form-text' }, slots.default && slots.default())
  }
})
</script>
