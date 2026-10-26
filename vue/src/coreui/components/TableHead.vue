<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CTableHead',
  props: {
    color: colorPropOptions
  },
  setup(props, { slots }) {
    return () => h('thead', { class: [{ [`table-${props.color}`]: props.color }] }, slots.default && slots.default())
  }
})
</script>
