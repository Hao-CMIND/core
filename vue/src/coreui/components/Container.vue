<script>
import { defineComponent, h } from 'vue'

const BREAKPOINTS = ['xxl', 'xl', 'lg', 'md', 'sm', 'fluid']

export default defineComponent({
  name: 'CContainer',
  props: {
    sm: Boolean,
    md: Boolean,
    lg: Boolean,
    xl: Boolean,
    xxl: Boolean,
    fluid: Boolean
  },
  setup(props, { slots }) {
    const classes = []

    // NOTE: computed once here in setup(), not reactive to later prop changes (matches dist).
    BREAKPOINTS.forEach(breakpoint => {
      props[breakpoint] && classes.push(`container-${breakpoint}`)
    })

    return () => h('div', { class: [classes.length > 0 ? classes : 'container'] }, slots.default && slots.default())
  }
})
</script>
