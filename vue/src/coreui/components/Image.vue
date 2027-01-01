<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CImage',
  props: {
    align: {
      type: String,
      validator: value => ['start', 'center', 'end'].includes(value)
    },
    fluid: Boolean,
    rounded: Boolean,
    thumbnail: Boolean
  },
  setup(props) {
    return () =>
      h('img', {
        class: [
          {
            [`float-${props.align}`]: props.align && (props.align === 'start' || props.align === 'end'),
            'd-block mx-auto': props.align && props.align === 'center',
            'img-fluid': props.fluid,
            rounded: props.rounded,
            'img-thumbnail': props.thumbnail
          }
        ]
      })
  }
})
</script>
