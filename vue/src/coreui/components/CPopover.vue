<script>
import {
  defineComponent,
  ref,
  watch,
  useId,
  onScopeDispose,
  Transition,
  h
} from 'vue'
import { executeAfterTransition } from '../utils/transition.js'
import CConditionalTeleport from './CConditionalTeleport.vue'
import { getRTLPlacement } from '../utils/getRTLPlacement.js'
import { usePopper } from '../composables/usePopper.js'

export default defineComponent({
  name: 'CPopover',
  inheritAttrs: false,
  props: {
    animation: { type: Boolean, default: true },
    container: { type: [Object, String], default: 'body' },
    content: String,
    delay: { type: [Number, Object], default: 0 },
    fallbackPlacements: {
      type: [String, Array],
      default: () => ['top', 'right', 'bottom', 'left'],
      validator: e =>
        typeof e === 'string'
          ? ['top', 'right', 'bottom', 'left'].includes(e)
          : Array.isArray(e)
            ? e.every(item => ['top', 'right', 'bottom', 'left'].includes(item))
            : false
    },
    offset: { type: Array, default: () => [0, 8] },
    placement: {
      type: String,
      default: 'top',
      validator: e => ['top', 'right', 'bottom', 'left'].includes(e)
    },
    popperConfig: { type: [Object, Function], default: void 0 },
    title: String,
    trigger: {
      type: [String, Array],
      default: 'click',
      validator: e =>
        typeof e === 'string'
          ? ['click', 'focus', 'hover'].includes(e)
          : Array.isArray(e)
            ? e.every(item => ['click', 'focus', 'hover'].includes(item))
            : false
    },
    visible: Boolean
  },
  emits: ['hide', 'show'],
  setup(r, { attrs: d, slots: f, emit: p }) {
    let triggerElement = ref(),
      popoverElement = ref(),
      isVisible = ref(r.visible),
      { initPopper, destroyPopper } = usePopper(),
      popoverId = `popover-${useId()}`,
      delayResolved =
        typeof r.delay === 'number' ? { show: r.delay, hide: r.delay } : r.delay,
      baseConfig = {
        modifiers: [
          { name: 'arrow', options: { element: '.popover-arrow' } },
          {
            name: 'flip',
            options: { fallbackPlacements: r.fallbackPlacements }
          },
          { name: 'offset', options: { offset: r.offset } }
        ],
        placement: getRTLPlacement(r.placement, triggerElement.value)
      },
      resolvedConfig = {
        ...baseConfig,
        ...(typeof r.popperConfig === 'function'
          ? r.popperConfig(baseConfig)
          : r.popperConfig)
      },
      handleKeydown = e => {
        e.key === 'Escape' &&
          (e.preventDefault(),
          e.stopPropagation(),
          setTimeout(() => {
            isVisible.value = false
          }, delayResolved.hide))
      },
      onEnter = (e, t) => {
        p('show')
        initPopper(triggerElement.value, popoverElement.value, resolvedConfig)
        e.classList.add('show')
        executeAfterTransition(() => t(), e)
      },
      onLeave = (e, t) => {
        p('hide')
        e.classList.remove('show')
        executeAfterTransition(() => {
          t()
          destroyPopper()
        }, e)
      }

    watch(isVisible, val => {
      val
        ? document.addEventListener('keydown', handleKeydown, true)
        : document.removeEventListener('keydown', handleKeydown, true)
    })

    onScopeDispose(() => {
      document.removeEventListener('keydown', handleKeydown, true)
    })

    let toggleVisibility = (e, shouldShow) => {
      triggerElement.value = e.target
      if (shouldShow) {
        setTimeout(() => {
          isVisible.value = true
        }, delayResolved.show)
        return
      }
      setTimeout(() => {
        isVisible.value = false
      }, delayResolved.hide)
    }

    return () => [
      h(
        CConditionalTeleport,
        { container: r.container, teleport: true },
        {
          default: () =>
            h(
              Transition,
              { onEnter: (e, t) => onEnter(e, t), onLeave: (e, t) => onLeave(e, t) },
              () =>
                isVisible.value &&
                h(
                  'div',
                  {
                    ...d,
                    class: [
                      'popover',
                      'bs-popover-auto',
                      { fade: r.animation },
                      d.class
                    ],
                    id: popoverId,
                    ref: popoverElement,
                    role: 'tooltip'
                  },
                  [
                    h('div', { class: 'popover-arrow' }),
                    (r.title || f.title) &&
                      h(
                        'div',
                        { class: 'popover-header' },
                        { default: () => (f.title && f.title()) || r.title }
                      ),
                    (r.content || f.content) &&
                      h(
                        'div',
                        { class: 'popover-body' },
                        {
                          default: () => (f.content && f.content()) || r.content
                        }
                      )
                  ]
                )
            )
        }
      ),
      f.toggler &&
        f.toggler({
          id: isVisible.value ? popoverId : null,
          on: {
            click: e => r.trigger.includes('click') && toggleVisibility(e, !isVisible.value),
            blur: e => r.trigger.includes('focus') && toggleVisibility(e, false),
            focus: e => r.trigger.includes('focus') && toggleVisibility(e, true),
            mouseenter: e => r.trigger.includes('hover') && toggleVisibility(e, true),
            mouseleave: e => r.trigger.includes('hover') && toggleVisibility(e, false)
          }
        })
    ]
  }
})
</script>
