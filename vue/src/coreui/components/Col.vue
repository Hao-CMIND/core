<script>
import { defineComponent, h } from 'vue'

const BREAKPOINTS = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs']

export default defineComponent({
  name: 'CCol',
  props: {
    xs: { type: [Boolean, Number, String, Object] },
    sm: { type: [Boolean, Number, String, Object] },
    md: { type: [Boolean, Number, String, Object] },
    lg: { type: [Boolean, Number, String, Object] },
    xl: { type: [Boolean, Number, String, Object] },
    xxl: { type: [Boolean, Number, String, Object] }
  },
  setup(props, { slots }) {
    const classes = []

    // NOTE: computed once here in setup(), not reactive to later prop changes (matches dist).
    BREAKPOINTS.forEach(breakpoint => {
      let value = props[breakpoint]
      const suffix = breakpoint === 'xs' ? '' : `-${breakpoint}`

      if (typeof value === 'string' && value.trim().startsWith('{') && value.trim().endsWith('}')) {
        try {
          value = Function(`return (${value})`)()
        } catch (_) {}
      }

      if (value) {
        if (typeof value === 'number' || typeof value === 'string') {
          classes.push(`col${suffix}-${value}`)
        }

        if (typeof value === 'boolean') {
          classes.push(`col${suffix}`)
        }
      }

      if (value && typeof value === 'object') {
        if (typeof value.span === 'number' || typeof value.span === 'string') {
          classes.push(`col${suffix}-${value.span}`)
        }

        if (typeof value.span === 'boolean') {
          classes.push(`col${suffix}`)
        }

        if (typeof value.order === 'number' || typeof value.order === 'string') {
          classes.push(`order${suffix}-${value.order}`)
        }

        if (typeof value.offset === 'number') {
          classes.push(`offset${suffix}-${value.offset}`)
        }
      }
    })

    return () => h('div', { class: [classes.length > 0 ? classes : 'col'] }, slots.default && slots.default())
  }
})
</script>
