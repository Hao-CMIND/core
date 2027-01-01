<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions, shapePropOptions, textColorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CAvatar',
  props: {
    color: colorPropOptions,
    shape: shapePropOptions,
    size: {
      type: String,
      validator: value => ['sm', 'md', 'lg', 'xl'].includes(value)
    },
    src: String,
    status: {
      type: String,
      validator: value => ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'dark', 'light'].includes(value)
    },
    textColor: textColorPropOptions
  },
  setup(props, { slots }) {
    return () =>
      h(
        'div',
        {
          class: [
            'avatar',
            {
              [`bg-${props.color}`]: props.color,
              [`avatar-${props.size}`]: props.size,
              [`text-${props.textColor}`]: props.textColor
            },
            `${props.shape}`
          ]
        },
        [
          props.src ? h('img', { src: props.src, class: 'avatar-img' }) : slots.default && slots.default(),
          props.status && h('span', { class: ['avatar-status', `bg-${props.status}`] })
        ]
      )
  }
})
</script>
