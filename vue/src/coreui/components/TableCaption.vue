<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CTableCaption',
  setup(props, { slots }) {
    return () => h('caption', {}, slots.default && slots.default())
  }
})
</script>
