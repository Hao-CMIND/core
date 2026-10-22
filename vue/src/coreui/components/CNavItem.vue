<script>
import { defineComponent, h } from 'vue'
import CNavLink from './CNavLink.vue'

export default defineComponent({
  name: 'CNavItem',
  inheritAttrs: false,
  props: {
    active: Boolean,
    as: {
      type: String,
      default: 'li'
    },
    class: String,
    disabled: Boolean,
    href: String
  },
  setup(props, { attrs, slots }) {
    return () =>
      h(
        props.as,
        {
          class: ['nav-item', props.class]
        },
        props.href
          ? h(
              CNavLink,
              {
                ...attrs,
                active: props.active,
                disabled: props.disabled,
                href: props.href
              },
              {
                default: () => slots.default && slots.default()
              }
            )
          : slots.default && slots.default()
      )
  }
})
</script>
