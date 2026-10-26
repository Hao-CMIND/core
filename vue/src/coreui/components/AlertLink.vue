<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CAlertLink',
  setup(props, { slots }) {
    return () => h('a', { class: 'alert-link' }, slots)
  },
})
</script>
