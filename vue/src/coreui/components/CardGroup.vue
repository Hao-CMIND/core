<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardGroup',
  setup(props, { slots }) {
    return () => h('div', { class: 'card-group' }, slots.default && slots.default())
  }
})
</script>
