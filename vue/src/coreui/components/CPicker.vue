<script>
import { cloneVNode, computed, defineComponent, h, onUnmounted, ref, watch } from 'vue'
import { createPopper } from '@popperjs/core'
import CConditionalTeleport from './CConditionalTeleport.vue'
import CFocusTrap from './CFocusTrap.vue'
import { isRTL } from '../utils/isRTL.js'

export default defineComponent({
  name: 'CPicker',
  props: {
    container: {
      type: [String, Object, Function],
      default: 'dropdown'
    },
    disabled: Boolean,
    dropdownClassNames: String,
    footer: Boolean,
    teleport: {
      type: [Boolean],
      default: false
    },
    visible: Boolean
  },
  emits: ['hide', 'show'],
  setup(props, { attrs, emit, slots }) {
    const rootRef = ref()
    const dropdownRef = ref()
    const togglerRef = ref()
    const popperInstance = ref()
    const visible = ref(props.visible)

    const container = computed(() =>
      !props.container || props.container === 'dropdown' || props.container === 'inline'
        ? undefined
        : props.container
    )
    const isTeleportEnabled = computed(() => props.teleport || !!container.value)

    watch(
      () => props.visible,
      () => {
        visible.value = props.visible
      }
    )

    const initPopper = () => {
      if (togglerRef.value && dropdownRef.value) {
        popperInstance.value = createPopper(togglerRef.value, dropdownRef.value, {
          placement: isRTL(rootRef.value) ? 'bottom-end' : 'bottom-start',
          modifiers: [
            {
              name: 'preventOverflow',
              options: { boundary: 'clippingParents' }
            },
            {
              name: 'offset',
              options: { offset: [0, 2] }
            }
          ]
        })
      }
    }

    const destroyPopper = () => {
      if (popperInstance.value) {
        popperInstance.value.destroy()
        popperInstance.value = undefined
      }
    }

    const handleKeyUp = event => {
      if (event.key === 'Escape') {
        visible.value = false
      }
    }

    const handleMouseUp = event => {
      if (
        (rootRef.value && rootRef.value.contains(event.target)) ||
        (dropdownRef.value && dropdownRef.value.contains(event.target))
      ) {
        return
      }
      visible.value = false
    }

    watch(visible, () => {
      if (props.container !== 'inline') {
        if (visible.value) {
          emit('show')
          window.addEventListener('mouseup', handleMouseUp)
          window.addEventListener('keyup', handleKeyUp)
          initPopper()
          return
        }
        emit('hide')
        window.removeEventListener('mouseup', handleMouseUp)
        window.removeEventListener('keyup', handleKeyUp)
        destroyPopper()
      }
    })

    onUnmounted(() => {
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('keyup', handleKeyUp)
    })

    switch (props.container) {
      case 'inline':
        return () =>
          h(
            'div',
            {
              class: 'picker',
              ref: rootRef
            },
            slots.default && slots.default()
          )
      default:
        return () =>
          h(
            CFocusTrap,
            {
              active: visible.value,
              ...(isTeleportEnabled.value && { additionalContainer: dropdownRef })
            },
            () =>
              h(
                'div',
                {
                  class: [attrs.class, { show: visible.value }],
                  ref: rootRef
                },
                [
                  slots.toggler &&
                    slots.toggler().map(togglerVNode =>
                      cloneVNode(togglerVNode, {
                        onClick: () => {
                          if (!props.disabled && !visible.value) {
                            visible.value = true
                          }
                        },
                        ref: el => {
                          togglerRef.value = el
                        }
                      })
                    ),
                  h(
                    CConditionalTeleport,
                    {
                      container: container.value ?? 'body',
                      teleport: isTeleportEnabled.value
                    },
                    {
                      default: () =>
                        h(
                          'div',
                          {
                            class: [
                              props.dropdownClassNames,
                              { show: isTeleportEnabled.value && visible.value }
                            ],
                            ref: dropdownRef
                          },
                          [
                            slots.default && slots.default(),
                            props.footer && slots.footer && slots.footer()
                          ]
                        )
                    }
                  )
                ]
              )
          )
    }
  }
})
</script>
