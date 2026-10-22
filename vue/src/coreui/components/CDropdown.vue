<script>
import { defineComponent, h, inject, nextTick, onUnmounted, provide, ref, watch, computed } from 'vue'
import CFocusTrap from './CFocusTrap.vue'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { isRTL } from '../utils/isRTL.js'
import { usePopper } from '../composables/usePopper.js'

const getPlacement = (placement, direction, alignment, rtl) => {
  let _placement = placement

  if (direction === 'dropup') {
    _placement = rtl ? 'top-end' : 'top-start'
  }

  if (direction === 'dropup-center') {
    _placement = 'top'
  }

  if (direction === 'dropend') {
    _placement = rtl ? 'left-start' : 'right-start'
  }

  if (direction === 'dropstart') {
    _placement = rtl ? 'right-start' : 'left-start'
  }

  if (alignment === 'end') {
    _placement = rtl ? 'bottom-start' : 'bottom-end'
  }

  return _placement
}

const getReferenceElement = (reference, toggleRef, dropdownRef) => {
  if (reference === 'parent') {
    return dropdownRef.value
  }

  if (reference instanceof HTMLElement) {
    return reference
  }

  if (reference instanceof Object && 'value' in reference) {
    return reference.value
  }

  return toggleRef.value
}

export default defineComponent({
  name: 'CDropdown',
  props: {
    alignment: {
      type: [String, Object],
      validator: value => {
        return (
          value === 'start' ||
          value === 'end' ||
          (value.xs !== undefined && (value.xs === 'start' || value.xs === 'end')) ||
          (value.sm !== undefined && (value.sm === 'start' || value.sm === 'end')) ||
          (value.md !== undefined && (value.md === 'start' || value.md === 'end')) ||
          (value.lg !== undefined && (value.lg === 'start' || value.lg === 'end')) ||
          (value.xl !== undefined && (value.xl === 'start' || value.xl === 'end')) ||
          (value.xxl !== undefined && (value.xxl === 'start' || value.xxl === 'end'))
        )
      }
    },
    autoClose: {
      type: [Boolean, String],
      default: true,
      validator: value => {
        return typeof value === 'boolean' || ['inside', 'outside'].includes(value)
      }
    },
    container: {
      type: [Object, String],
      default: 'body'
    },
    dark: Boolean,
    direction: {
      type: String,
      validator: value => {
        return ['center', 'dropup', 'dropup-center', 'dropend', 'dropstart'].includes(value)
      }
    },
    disabled: Boolean,
    offset: {
      type: Array,
      default: () => [0, 2]
    },
    placement: {
      type: String,
      default: 'bottom-start'
    },
    popper: {
      type: Boolean,
      default: true
    },
    popperConfig: {
      type: [Object, Function],
      default: undefined
    },
    reference: {
      type: [String, Object],
      default: 'toggle'
    },
    teleport: {
      type: Boolean,
      default: false
    },
    trigger: {
      type: String,
      default: 'click'
    },
    variant: {
      type: String,
      default: 'dropdown',
      validator: value => {
        return ['btn-group', 'dropdown', 'input-group', 'nav-item'].includes(value)
      }
    },
    visible: Boolean
  },
  emits: ['hide', 'show'],
  setup(props, { slots, emit }) {
    const dropdownRef = ref(null)
    const dropdownMenuRef = ref(null)
    const dropdownToggleRef = ref(null)
    const pendingKeyDownEventRef = ref(null)
    const popper = ref(typeof props.alignment !== 'object' && props.popper)
    const visible = ref(props.visible)

    const { initPopper, destroyPopper } = usePopper()

    const popperConfig = computed(() => {
      const _popperConfig = {
        modifiers: [
          {
            name: 'offset',
            options: {
              offset: props.offset
            }
          }
        ],
        placement: getPlacement(props.placement, props.direction, props.alignment, isRTL(dropdownMenuRef.value))
      }

      return {
        ..._popperConfig,
        ...(typeof props.popperConfig === 'function' ? props.popperConfig(_popperConfig) : props.popperConfig)
      }
    })

    watch(
      () => props.visible,
      () => {
        visible.value = props.visible
      }
    )

    watch(visible, () => {
      if (visible.value && dropdownToggleRef.value && dropdownMenuRef.value) {
        const reference = getReferenceElement(props.reference, dropdownToggleRef, dropdownRef)
        reference && popper.value && initPopper(reference, dropdownMenuRef.value, popperConfig.value)

        window.addEventListener('click', handleClick)
        window.addEventListener('keyup', handleKeyUp)
        dropdownToggleRef.value.addEventListener('keydown', handleKeydown)
        dropdownMenuRef.value.addEventListener('keydown', handleKeydown)

        if (pendingKeyDownEventRef.value) {
          nextTick(() => {
            handleKeydown(pendingKeyDownEventRef.value)
            pendingKeyDownEventRef.value = null
          })
        }

        emit('show')
        return
      }

      popper.value && destroyPopper()
      window.removeEventListener('click', handleClick)
      window.removeEventListener('keyup', handleKeyUp)
      dropdownMenuRef.value?.removeEventListener('keydown', handleKeydown)
      dropdownToggleRef.value?.removeEventListener('keydown', handleKeydown)
      emit('hide')
    })

    onUnmounted(() => {
      dropdownToggleRef.value?.removeEventListener('keydown', handleKeydown)
      dropdownMenuRef.value?.removeEventListener('keydown', handleKeydown)
    })

    provide('config', {
      alignment: props.alignment,
      container: props.container,
      dark: props.dark,
      popper: props.popper,
      teleport: props.teleport
    })
    provide('variant', props.variant)
    provide('visible', visible)
    provide('dropdownToggleRef', dropdownToggleRef)
    provide('dropdownMenuRef', dropdownMenuRef)
    provide('pendingKeyDownEventRef', pendingKeyDownEventRef)

    const handleKeydown = event => {
      if (dropdownMenuRef.value && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
        event.preventDefault()
        const target = event.target
        const items = Array.from(
          dropdownMenuRef.value.querySelectorAll('.dropdown-item:not(.disabled):not(:disabled)')
        )

        getNextActiveElement(items, target, event.key === 'ArrowDown', true).focus()
      }
    }

    const handleKeyUp = event => {
      if (props.autoClose === false) {
        return
      }

      if (event.key === 'Escape') {
        setVisible(false)
        dropdownToggleRef.value?.focus()
      }
    }

    const handleClick = event => {
      if (!dropdownToggleRef.value || !dropdownMenuRef.value) {
        return
      }

      if (event.button === 2) {
        return
      }

      const _composedPath = event.composedPath()
      const isOnToggle = _composedPath.includes(dropdownToggleRef.value)
      const isOnMenu = _composedPath.includes(dropdownMenuRef.value)

      if (isOnToggle) {
        return
      }

      const target = event.target
      if (isOnMenu && target && /^(input|select|option|textarea|form)$/i.test(target.tagName)) {
        return
      }

      if (
        props.autoClose === true ||
        (props.autoClose === 'inside' && isOnMenu) ||
        (props.autoClose === 'outside' && !isOnMenu)
      ) {
        setVisible(false)
      }
    }

    const setVisible = (_visible, event) => {
      if (props.disabled) {
        return
      }

      if (typeof _visible === 'boolean') {
        if (event) {
          pendingKeyDownEventRef.value = event || null
        }

        visible.value = _visible
        return
      }
    }

    provide('setVisible', setVisible)

    return () =>
      h(
        CFocusTrap,
        {
          active: props.teleport && visible.value,
          additionalContainer: dropdownMenuRef
        },
        () =>
          props.variant === 'input-group'
            ? [slots.default && slots.default()]
            : h(
                'div',
                {
                  class: [
                    props.variant === 'nav-item' ? 'nav-item dropdown' : props.variant,
                    props.direction === 'center'
                      ? 'dropdown-center'
                      : props.direction === 'dropup-center'
                        ? 'dropup dropup-center'
                        : props.direction
                  ],
                  ref: dropdownRef
                },
                slots.default && slots.default()
              )
      )
  }
})
</script>
