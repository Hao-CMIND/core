<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CInputGroup',
  props: {
    size: { type: String, validator: value => ['sm', 'lg'].includes(value) }
  },
  setup(props, { slots }) {
    return () =>
      h('div', { class: ['input-group', { [`input-group-${props.size}`]: props.size }] }, slots.default && slots.default())
  }
})
</script>
