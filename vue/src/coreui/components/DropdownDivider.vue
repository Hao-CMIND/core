<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CDropdownDivider',
  setup() {
    return () => h('hr', { class: 'dropdown-divider' })
  }
})
</script>
