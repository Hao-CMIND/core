<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CSidebarBrand',
  props: {
    as: { type: String, default: 'div' },
    href: String
  },
  setup(props, { slots }) {
    return () =>
      h(props.as ?? (props.href ? 'a' : 'div'), { class: 'sidebar-brand', href: props.href }, slots.default && slots.default())
  }
})
</script>
