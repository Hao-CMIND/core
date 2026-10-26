<script>
import { cloneVNode, defineComponent, h, onMounted, onUnmounted, ref, watch } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  'details',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]'
].join(',')

const isDisabled = element => {
  if (!element || element.nodeType !== Node.ELEMENT_NODE || element.classList.contains('disabled')) {
    return true
  }

  if ('disabled' in element && typeof element.disabled === 'boolean') {
    return element.disabled
  }

  return element.hasAttribute('disabled') && element.getAttribute('disabled') !== 'false'
}

const isVisible = element => {
  if (!element || typeof element !== 'object' || !('nodeType' in element) || typeof element.nodeType !== 'number') {
    return false
  }

  if (element.getClientRects().length === 0) {
    return false
  }

  const isVisibleCss = getComputedStyle(element).getPropertyValue('visibility') === 'visible'
  const closedDetails = element.closest('details:not([open])')

  if (closedDetails && closedDetails !== element && element.closest('summary')?.parentNode !== closedDetails) {
    return false
  }

  return isVisibleCss
}

const getFocusableElements = container =>
  [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(element => !isDisabled(element) && isVisible(element))

export default defineComponent({
  name: 'CFocusTrap',
  props: {
    active: { type: Boolean, default: true },
    additionalContainer: { type: Object, default: undefined },
    focusFirstElement: { type: Boolean, default: false },
    restoreFocus: { type: Boolean, default: true }
  },
  emits: {
    activate: () => true,
    deactivate: () => true
  },
  setup(props, { emit, slots, expose }) {
    const containerRef = ref(null)
    const lastActiveElement = ref(null)
    const active = ref(false)
    const tabDirection = ref('forward')
    const lastContainer = ref(null)
    let keydownHandler = null
    let focusinHandler = null

    const activate = () => {
      const container = containerRef.value
      const additionalContainer = props.additionalContainer?.value || null

      if (!container) {
        return
      }

      lastActiveElement.value = document.activeElement
      active.value = true

      if (props.focusFirstElement) {
        const focusableElements = getFocusableElements(container)

        if (focusableElements.length > 0) {
          focusableElements[0].focus({ preventScroll: true })
        } else {
          container.focus({ preventScroll: true })
        }
      } else {
        container.focus({ preventScroll: true })
      }

      emit('activate')

      focusinHandler = event => {
        if (containerRef.value !== lastContainer.value) {
          return
        }

        const target = event.target

        if (
          target === document ||
          target === container ||
          container.contains(target) ||
          (additionalContainer && (target === additionalContainer || additionalContainer.contains(target)))
        ) {
          return
        }

        const focusableElements = getFocusableElements(container)

        if (focusableElements.length === 0) {
          container.focus({ preventScroll: true })
        } else if (tabDirection.value === 'backward') {
          focusableElements.at(-1)?.focus({ preventScroll: true })
        } else {
          focusableElements[0].focus({ preventScroll: true })
        }
      }

      keydownHandler = event => {
        if (event.key !== 'Tab') {
          return
        }

        lastContainer.value = container
        tabDirection.value = event.shiftKey ? 'backward' : 'forward'

        if (!additionalContainer) {
          return
        }

        const containerFocusable = getFocusableElements(container)
        const additionalFocusable = getFocusableElements(additionalContainer)

        if (containerFocusable.length === 0 && additionalFocusable.length === 0) {
          event.preventDefault()
          return
        }

        const activeElement = document.activeElement
        const isInContainer = containerFocusable.includes(activeElement)
        const isInAdditional = additionalFocusable.includes(activeElement)

        if (isInContainer) {
          const index = containerFocusable.indexOf(activeElement)

          if (!event.shiftKey && index === containerFocusable.length - 1 && additionalFocusable.length > 0) {
            event.preventDefault()
            additionalFocusable[0].focus({ preventScroll: true })
          } else if (event.shiftKey && index === 0 && additionalFocusable.length > 0) {
            event.preventDefault()
            additionalFocusable.at(-1)?.focus({ preventScroll: true })
          }
        } else if (isInAdditional) {
          const index = additionalFocusable.indexOf(activeElement)

          if (!event.shiftKey && index === additionalFocusable.length - 1 && containerFocusable.length > 0) {
            event.preventDefault()
            containerFocusable[0].focus({ preventScroll: true })
          } else if (event.shiftKey && index === 0 && containerFocusable.length > 0) {
            event.preventDefault()
            containerFocusable.at(-1)?.focus({ preventScroll: true })
          }
        }
      }

      container.addEventListener('keydown', keydownHandler, true)
      additionalContainer && additionalContainer.addEventListener('keydown', keydownHandler, true)
      document.addEventListener('focusin', focusinHandler, true)
    }

    const deactivate = () => {
      if (!active.value) {
        return
      }

      const container = containerRef.value
      const additionalContainer = props.additionalContainer?.value || null

      container && keydownHandler && container.removeEventListener('keydown', keydownHandler, true)
      additionalContainer && keydownHandler && additionalContainer.removeEventListener('keydown', keydownHandler, true)
      focusinHandler && document.removeEventListener('focusin', focusinHandler, true)

      if (props.restoreFocus && lastActiveElement.value?.isConnected) {
        lastActiveElement.value.focus({ preventScroll: true })
      }

      emit('deactivate')
      active.value = false
      lastActiveElement.value = null
    }

    watch(
      () => props.active,
      value => {
        if (value && containerRef.value) {
          activate()
        } else {
          deactivate()
        }
      },
      { immediate: false }
    )

    watch(
      () => props.additionalContainer?.value,
      () => {
        if (props.active && active.value) {
          deactivate()
          activate()
        }
      }
    )

    onMounted(() => {
      if (props.active && containerRef.value) {
        activate()
      }
    })

    onUnmounted(() => {
      deactivate()
    })

    expose({ containerRef })

    return () => {
      const vnode = slots.default?.()?.[0]

      if (!vnode) {
        return null
      }

      const originalRef = vnode.props?.ref

      return cloneVNode(vnode, {
        ref: element => {
          const el = element?.$el ?? element
          containerRef.value = el

          if (typeof originalRef === 'function') {
            originalRef(element)
          } else if (originalRef && typeof originalRef === 'object' && 'value' in originalRef) {
            originalRef.value = element
          }
        }
      })
    }
  }
})
</script>
