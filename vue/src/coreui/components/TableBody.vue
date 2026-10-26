<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CTableBody',
  props: {
    color: colorPropOptions
  },
  setup(props, { slots }) {
    return () => h('tbody', { class: [{ [`table-${props.color}`]: props.color }] }, slots.default && slots.default())
  }
})
</script>
