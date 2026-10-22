<script>
import { defineComponent, h } from 'vue'
import CLink from './CLink.vue'

export default defineComponent({
  name: 'CDropdownItem',
  props: {
    active: Boolean,
    as: {
      type: String,
      default: 'a'
    },
    disabled: Boolean,
    href: String
  },
  setup(props, { slots }) {
    return () =>
      h(
        CLink,
        {
          class: 'dropdown-item',
          active: props.active,
          as: props.as,
          disabled: props.disabled,
          href: props.href
        },
        {
          default: () => slots.default && slots.default()
        }
      )
  }
})
</script>
