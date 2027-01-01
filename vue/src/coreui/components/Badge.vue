<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions, shapePropOptions, textColorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CBadge',
  props: {
    as: { type: String, default: 'span' },
    color: colorPropOptions,
    position: {
      type: String,
      validator: value => ['top-start', 'top-end', 'bottom-end', 'bottom-start'].includes(value)
    },
    shape: shapePropOptions,
    size: { type: String, validator: value => value === 'sm' },
    textBgColor: colorPropOptions,
    textColor: textColorPropOptions
  },
  setup(props, { slots }) {
    return () =>
      h(
        props.as,
        {
          class: [
            'badge',
            {
              [`bg-${props.color}`]: props.color,
              'position-absolute translate-middle': props.position,
              'top-0': props.position && props.position.includes('top'),
              'top-100': props.position && props.position.includes('bottom'),
              'start-100': props.position && props.position.includes('end'),
              'start-0': props.position && props.position.includes('start'),
              [`badge-${props.size}`]: props.size,
              [`text-${props.textColor}`]: props.textColor,
              [`text-bg-${props.textBgColor}`]: props.textBgColor
            },
            props.shape
          ]
        },
        slots.default && slots.default()
      )
  }
})
</script>
