<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CBreadcrumbItem',
  props: {
    active: Boolean,
    href: String
  },
  setup(props, { slots }) {
    return () =>
      h(
        'li',
        {
          class: ['breadcrumb-item', { active: props.active }],
          ...(props.active && { 'aria-current': 'page' })
        },
        props.href ? h('a', { href: props.href }, slots.default && slots.default()) : slots.default && slots.default()
      )
  }
})
</script>
