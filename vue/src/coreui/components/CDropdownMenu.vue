<script>
import { defineComponent, h, inject } from 'vue'
import CConditionalTeleport from './CConditionalTeleport.vue'

const getAlignmentClassNames = alignment => {
  const classNames = []

  if (typeof alignment === 'object') {
    for (const key in alignment) {
      classNames.push(`dropdown-menu${key === 'xs' ? '' : `-${key}`}-${alignment[key]}`)
    }
  }

  if (typeof alignment === 'string') {
    classNames.push(`dropdown-menu-${alignment}`)
  }

  return classNames
}

export default defineComponent({
  name: 'CDropdownMenu',
  inheritAttrs: false,
  props: {
    as: {
      type: String,
      default: 'div'
    }
  },
  setup(props, { attrs, slots }) {
    const dropdownMenuRef = inject('dropdownMenuRef')
    const config = inject('config')
    const visible = inject('visible')

    const { alignment, container, dark, popper, teleport } = config

    return () =>
      h(
        CConditionalTeleport,
        {
          container,
          teleport
        },
        {
          default: () =>
            h(
              props.as,
              {
                ...attrs,
                class: ['dropdown-menu', { show: visible.value }, getAlignmentClassNames(alignment), attrs.class],
                ...((typeof alignment === 'object' || !popper) && { 'data-popper': 'static' }),
                ...(dark && { 'data-theme': 'dark' }),
                ref: dropdownMenuRef
              },
              props.as === 'ul'
                ? slots.default && slots.default().map(vnode => h('li', {}, vnode))
                : slots.default && slots.default()
            )
        }
      )
  }
})
</script>
