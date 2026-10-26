<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CNav',
  props: {
    as: { type: String, default: 'ul' },
    layout: { type: String, validator: value => ['fill', 'justified'].includes(value) },
    variant: {
      type: String,
      validator: value =>
        ['enclosed', 'enclosed-pills', 'pills', 'tabs', 'underline', 'underline-border'].includes(value)
    }
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: [
            'nav',
            props.variant === 'enclosed-pills' && 'nav-enclosed',
            { [`nav-${props.layout}`]: props.layout, [`nav-${props.variant}`]: props.variant }
          ],
          role: 'navigation'
        },
        slots.default && slots.default()
      )
  }
})
</script>
