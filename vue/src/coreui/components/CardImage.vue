<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CCardImage',
  props: {
    as: { type: String, default: 'img' },
    orientation: { type: String, validator: value => ['top', 'bottom'].includes(value) }
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        { class: `card-img${props.orientation ? `-${props.orientation}` : ''}` },
        slots.default && slots.default()
      )
  }
})
</script>
