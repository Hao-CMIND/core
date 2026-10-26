<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CDropdownHeader',
  props: {
    as: { type: String, default: 'h6' }
  },
  setup(props, { slots }) {
    return () => h(props.as, { class: 'dropdown-header' }, slots.default && slots.default())
  }
})
</script>
