<script>
import { defineComponent, h, onUnmounted, ref, Transition, useId, watch } from 'vue'
import { executeAfterTransition } from '../utils/transition.js'
import CConditionalTeleport from './CConditionalTeleport.vue'
import { getRTLPlacement } from '../utils/getRTLPlacement.js'
import { usePopper } from '../composables/usePopper.js'

export default defineComponent({
  name: 'CTooltip',
  inheritAttrs: false,
  props: {
    animation: { type: Boolean, default: true },
    container: { type: [Object, String], default: 'body' },
    content: String,
    delay: { type: [Number, Object], default: 0 },
    fallbackPlacements: {
      type: [String, Array],
      default: () => ['top', 'right', 'bottom', 'left'],
      validator: value => {
        if (typeof value === 'string') {
          return ['top', 'right', 'bottom', 'left'].includes(value)
        }

        if (Array.isArray(value)) {
          return value.every(e => ['top', 'right', 'bottom', 'left'].includes(e))
        }

        return false
      }
    },
    offset: { type: Array, default: () => [0, 6] },
    placement: {
      type: String,
      default: 'top',
      validator: value => ['top', 'right', 'bottom', 'left'].includes(value)
    },
    popperConfig: { type: [Object, Function], default: undefined },
    trigger: {
      type: [String, Array],
      default: () => ['hover', 'focus'],
      validator: value => {
        if (typeof value === 'string') {
          return ['click', 'focus', 'hover'].includes(value)
        }

        if (Array.isArray(value)) {
          return value.every(e => ['click', 'focus', 'hover'].includes(e))
        }

        return false
      }
    },
    visible: Boolean
  },
  emits: ['hide', 'show'],
  setup(props, { attrs, slots, emit }) {
    const togglerRef = ref()
    const tooltipRef = ref()
    const visible = ref(props.visible)

    const { initPopper, destroyPopper } = usePopper()

    const uid = `tooltip-${useId()}`
    const delay = typeof props.delay === 'number' ? { show: props.delay, hide: props.delay } : props.delay

    // Quirk: popperConfig is computed once at setup (not reactive), and togglerRef.value is still undefined here
    const popperConfig = {
      modifiers: [
        {
          name: 'arrow',
          options: {
            element: '.tooltip-arrow'
          }
        },
        {
          name: 'flip',
          options: {
            fallbackPlacements: props.fallbackPlacements
          }
        },
        {
          name: 'offset',
          options: {
            offset: props.offset
          }
        }
      ],
      placement: getRTLPlacement(props.placement, togglerRef.value)
    }

    const computedPopperConfig = {
      ...popperConfig,
      ...(typeof props.popperConfig === 'function' ? props.popperConfig(popperConfig) : props.popperConfig)
    }

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        setTimeout(() => {
          visible.value = false
        }, delay.hide)
      }
    }

    const handleEnter = (el, done) => {
      emit('show')
      initPopper(togglerRef.value, tooltipRef.value, computedPopperConfig)
      el.classList.add('show')
      executeAfterTransition(() => done(), el)
    }

    const handleLeave = (el, done) => {
      emit('hide')
      el.classList.remove('show')
      executeAfterTransition(() => {
        done()
        destroyPopper()
      }, el)
    }

    watch(visible, () => {
      if (visible.value) {
        document.addEventListener('keydown', handleKeyDown, true)
      } else {
        document.removeEventListener('keydown', handleKeyDown, true)
      }
    })

    onUnmounted(() => {
      document.removeEventListener('keydown', handleKeyDown, true)
    })

    const toggleVisible = (event, _visible) => {
      togglerRef.value = event.target

      if (_visible) {
        setTimeout(() => {
          visible.value = true
        }, delay.show)
        return
      }

      setTimeout(() => {
        visible.value = false
      }, delay.hide)
    }

    return () => [
      h(
        CConditionalTeleport,
        {
          container: props.container,
          teleport: true
        },
        {
          default: () =>
            h(
              Transition,
              {
                onEnter: (el, done) => handleEnter(el, done),
                onLeave: (el, done) => handleLeave(el, done)
              },
              () =>
                visible.value &&
                h(
                  'div',
                  {
                    ...attrs,
                    class: ['tooltip', 'bs-tooltip-auto', { fade: props.animation }, attrs.class],
                    id: uid,
                    ref: tooltipRef,
                    role: 'tooltip'
                  },
                  [
                    h('div', { class: 'tooltip-arrow' }),
                    (props.content || slots.content) &&
                      h(
                        'div',
                        { class: 'tooltip-inner' },
                        {
                          default: () => (slots.content && slots.content()) || props.content
                        }
                      )
                  ]
                )
            )
        }
      ),
      slots.toggler &&
        slots.toggler({
          id: visible.value ? uid : null,
          on: {
            click: event => props.trigger.includes('click') && toggleVisible(event, !visible.value),
            blur: event => props.trigger.includes('focus') && toggleVisible(event, false),
            focus: event => props.trigger.includes('focus') && toggleVisible(event, true),
            mouseenter: event => props.trigger.includes('hover') && toggleVisible(event, true),
            mouseleave: event => props.trigger.includes('hover') && toggleVisible(event, false)
          }
        })
    ]
  }
})
</script>
