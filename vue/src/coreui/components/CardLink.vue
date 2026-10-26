<script>
import { defineComponent, h } from 'vue'
import CLink from './Link.vue'

export default defineComponent({
  name: 'CCardLink',
  props: {
    href: { type: String, default: '#' }
  },
  setup(props, { slots }) {
    return () =>
      h(
        CLink,
        { class: 'card-link', href: props.href },
        { default: () => slots.default && slots.default() }
      )
  }
})
</script>
