<script>
import { defineComponent, h } from 'vue'
import CLink from './CLink.vue'

export default defineComponent({
  name: 'CPaginationItem',
  props: {
    active: Boolean,
    as: String,
    disabled: Boolean,
    href: String
  },
  setup(props, { slots }) {
    return () => {
      const as = props.as ?? (props.active ? 'span' : 'a')

      return h(
        'li',
        {
          class: ['page-item', { active: props.active, disabled: props.disabled }],
          // Note: `active` is also passed as an attribute on the <li> (as in the original source)
          ...(props.active && { active: props.active, 'aria-current': 'page' })
        },
        as === 'a'
          ? h(
              CLink,
              {
                as,
                class: ['page-link'],
                href: props.href
              },
              {
                default: () => slots.default && slots.default()
              }
            )
          : h(as, { class: ['page-link'] }, slots.default && slots.default())
      )
    }
  }
})
</script>
