<script>
import { defineComponent, h } from 'vue'

export default defineComponent({
  name: 'CNavbarBrand',
  props: {
    as: { type: String, default: 'a' },
    href: String
  },
  setup(props, { slots }) {
    return () =>
      h(props.as ?? (props.href ? 'a' : 'span'), { class: 'navbar-brand', href: props.href }, slots.default && slots.default())
  }
})
</script>
