<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CCallout',
  props: {
    color: colorPropOptions
  },
  setup(props, { slots }) {
    return () => h('div', { class: ['callout', { [`callout-${props.color}`]: props.color }] }, slots.default && slots.default())
  }
})
</script>
