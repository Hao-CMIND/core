<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CListGroup',
  props: {
    as: { type: String, default: 'ul' },
    flush: Boolean,
    layout: {
      type: String,
      validator: value =>
        ['horizontal', 'horizontal-sm', 'horizontal-md', 'horizontal-lg', 'horizontal-xl', 'horizontal-xxl'].includes(value)
    }
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: ['list-group', { 'list-group-flush': props.flush, [`list-group-${props.layout}`]: props.layout }]
        },
        slots.default && slots.default()
      )
  }
})
</script>
