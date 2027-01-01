<script>
import { defineComponent, h } from 'vue'
import { colorPropOptions } from '../utils/props.js'

const BREAKPOINTS = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs']

export default defineComponent({
  name: 'CPlaceholder',
  props: {
    animation: { type: String, validator: value => ['glow', 'wave'].includes(value) },
    as: { type: String, default: 'span' },
    color: colorPropOptions,
    size: { type: String, validator: value => ['xs', 'sm', 'lg'].includes(value) },
    xs: Number,
    sm: Number,
    md: Number,
    lg: Number,
    xl: Number,
    xxl: Number
  },
  setup(props, { slots }) {
    const classes = []

    // NOTE: computed once here in setup(), not reactive to later prop changes (matches dist).
    BREAKPOINTS.forEach(breakpoint => {
      const value = props[breakpoint]
      const suffix = breakpoint === 'xs' ? '' : `-${breakpoint}`

      if (typeof value === 'number') {
        classes.push(`col${suffix}-${value}`)
      }

      if (typeof value === 'boolean') {
        classes.push(`col${suffix}`)
      }
    })

    return () =>
      h(
        props.as,
        {
          class: [
            props.animation ? `placeholder-${props.animation}` : 'placeholder',
            {
              [`bg-${props.color}`]: props.color,
              [`placeholder-${props.size}`]: props.size
            },
            classes
          ]
        },
        slots.default && slots.default()
      )
  }
})
</script>
