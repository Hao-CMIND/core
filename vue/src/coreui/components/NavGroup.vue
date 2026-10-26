<script>
import { computed, defineComponent, getCurrentInstance, h, inject, provide, ref, useId, watch } from 'vue'
import { executeAfterTransition } from '../utils/transition.js'

export default defineComponent({
  name: 'CNavGroup',
  props: {
    as: { type: String, default: 'li' },
    compact: Boolean,
    visible: { type: Boolean, default: undefined }
  },
  emits: ['update:visible', 'visible-change'],
  setup(props, { slots, emit }) {
    const uid = useId()
    // Whether the parent listens to `update:visible` (controlled mode)
    const hasVisibleListener = !!getCurrentInstance()?.vnode.props?.['onUpdate:visible']
    const navItemsRef = ref()

    const parentActiveKey = inject('cNavGroupActiveKey', undefined)
    const parentSetActiveKey = inject('cNavGroupSetActiveKey', undefined)
    const parentOpenBranch = inject('cNavGroupOpenBranch', undefined)

    const isControlled = computed(() => props.visible !== undefined && hasVisibleListener)
    const localVisible = ref(!!props.visible)
    const isVisible = computed(() => {
      if (isControlled.value) {
        return props.visible
      }

      return parentActiveKey ? parentActiveKey.value === uid : localVisible.value
    })

    const activeKey = ref()

    provide('cNavGroupActiveKey', activeKey)
    provide('cNavGroupSetActiveKey', key => {
      activeKey.value = key
    })
    provide('cNavGroupOpenBranch', () => {
      parentSetActiveKey?.(uid)
      parentOpenBranch?.()
    })

    watch(
      () => props.visible,
      value => {
        if (value === undefined) {
          return
        }

        if (parentSetActiveKey) {
          if (value) {
            parentSetActiveKey(uid)
          } else if (parentActiveKey && parentActiveKey.value === uid) {
            parentSetActiveKey(undefined)
          }
        } else {
          localVisible.value = value
        }
      },
      { immediate: true }
    )

    watch(
      () => parentActiveKey?.value,
      value => {
        if (isControlled.value && props.visible && value !== undefined && value !== uid) {
          emit('update:visible', false)
        }
      }
    )

    watch(
      isVisible,
      value => {
        emit('visible-change', value)

        const el = navItemsRef.value
        if (!el) {
          return
        }

        el.style.display = 'block'

        if (value) {
          el.style.height = '0px'
          el.offsetHeight // force reflow
          el.style.height = `${el.scrollHeight}px`
          executeAfterTransition(() => {
            el.style.height = 'auto'
          }, el)
        } else {
          el.style.height = `${el.scrollHeight}px`
          el.offsetHeight // force reflow
          el.style.height = '0px'
          executeAfterTransition(() => {
            el.style.display = ''
            el.style.height = ''
          }, el)
        }
      },
      { flush: 'post' }
    )

    const handleTogglerClick = event => {
      event.preventDefault()
      const next = !isVisible.value

      emit('update:visible', next)

      if (!isControlled.value) {
        if (parentSetActiveKey) {
          parentSetActiveKey(next ? uid : undefined)
        } else {
          localVisible.value = next
        }
      }
    }

    return () =>
      h(props.as, { class: ['nav-group', { show: isVisible.value }] }, [
        slots.togglerContent &&
          h(
            'a',
            {
              'aria-expanded': isVisible.value,
              class: ['nav-link', 'nav-group-toggle'],
              href: '#',
              onClick: handleTogglerClick
            },
            slots.togglerContent && slots.togglerContent({ visible: isVisible.value })
          ),
        h(
          props.as === 'div' ? 'div' : 'ul',
          {
            class: ['nav-group-items', { compact: props.compact }],
            ref: navItemsRef
          },
          slots.default && slots.default()
        )
      ])
  }
})
</script>
