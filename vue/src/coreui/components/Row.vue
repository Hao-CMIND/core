<script>
import { defineComponent, h } from 'vue'

const BREAKPOINTS = ['xxl', 'xl', 'lg', 'md', 'sm', 'xs']

export default defineComponent({
  name: 'CRow',
  props: {
    xs: Object,
    sm: Object,
    md: Object,
    lg: Object,
    xl: Object,
    xxl: Object
  },
  setup(props, { slots }) {
    const classes = []

    // NOTE: this class list is computed once here in setup(), not via computed()/watch — it will
    // not update if the xs/sm/md/lg/xl/xxl props change after the initial render (matches dist).
    BREAKPOINTS.forEach(breakpoint => {
      const value = props[breakpoint]
      const suffix = breakpoint === 'xs' ? '' : `-${breakpoint}`

      if (typeof value === 'object') {
        value.cols && classes.push(`row-cols${suffix}-${value.cols}`)
        typeof value.gutter === 'number' && classes.push(`g${suffix}-${value.gutter}`)
        typeof value.gutterX === 'number' && classes.push(`gx${suffix}-${value.gutterX}`)
        typeof value.gutterY === 'number' && classes.push(`gy${suffix}-${value.gutterY}`)
      }
    })

    return () => h('div', { class: ['row', classes] }, slots.default && slots.default())
  }
})
</script>
