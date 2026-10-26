<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CTableFoot',
  props: {
    color: colorPropOptions
  },
  setup(props, { slots }) {
    return () => h('tfoot', { class: [{ [`table-${props.color}`]: props.color }] }, slots.default && slots.default())
  }
})
</script>
