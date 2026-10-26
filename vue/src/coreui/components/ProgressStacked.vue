<script>
import { defineComponent, h, provide } from 'vue'

export default defineComponent({
  name: 'CProgressStacked',
  props: {},
  setup(props, { slots }) {
    provide('stacked', true)
    return () => h('div', { class: 'progress-stacked' }, slots.default && slots.default())
  },
})
</script>
