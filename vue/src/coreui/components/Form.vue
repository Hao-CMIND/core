<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CForm',
  props: {
    validated: Boolean
  },
  setup(props, { slots }) {
    return () => h('form', { class: [{ 'was-validated': props.validated }] }, slots.default && slots.default())
  }
})
</script>
