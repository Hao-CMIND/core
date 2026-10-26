<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions, textColorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CCard',
  props: {
    color: colorPropOptions,
    textBgColor: colorPropOptions,
    textColor: textColorPropOptions
  },
  setup(props, { slots }) {
    return () =>
      h(
        'div',
        {
          class: [
            'card',
            {
              [`bg-${props.color}`]: props.color,
              [`text-${props.textColor}`]: props.textColor,
              [`text-bg-${props.textBgColor}`]: props.textBgColor
            }
          ]
        },
        slots.default && slots.default()
      )
  }
})
</script>
