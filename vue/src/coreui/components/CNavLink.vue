<script>
import { defineComponent, h, inject, onMounted, watch } from 'vue'
import CLink from './CLink.vue'

export default defineComponent({
  name: 'CNavLink',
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
    const openBranch = inject('cNavGroupOpenBranch', undefined)

    onMounted(() => {
      if (props.active && openBranch) {
        openBranch()
      }
    })

    watch(
      () => props.active,
      (newVal, oldVal) => {
        if (newVal && !oldVal && openBranch) {
          openBranch()
        }
      }
    )

    return () =>
      h(
        CLink,
        {
          as: props.as,
          active: props.active,
          class: 'nav-link',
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
