<script>
import { defineComponent, h, onUnmounted, ref, Transition, watch, withDirectives } from 'vue'
import { vCVisible } from '../directives/vcVisible.js'
import { executeAfterTransition } from '../utils/transition.js'
import CBackdrop from './CBackdrop.vue'
import CFocusTrap from './CFocusTrap.vue'

export default defineComponent({
  name: 'COffcanvas',
  inheritAttrs: false,
  props: {
    backdrop: {
      type: [Boolean, String],
      default: true,
      validator: value => (typeof value === 'string' ? ['static'].includes(value) : typeof value === 'boolean')
    },
    dark: Boolean,
    keyboard: { type: Boolean, default: true },
    placement: {
      type: String,
      required: true,
      validator: value => ['start', 'end', 'top', 'bottom'].includes(value)
    },
    responsive: {
      type: [Boolean, String],
      default: true,
      validator: value =>
        typeof value === 'string' ? ['sm', 'md', 'lg', 'xl', 'xxl'].includes(value) : typeof value === 'boolean'
    },
    scroll: { type: Boolean, default: false },
    visible: { type: Boolean, default: false }
  },
  emits: ['hide', 'show'],
  setup(props, { attrs, emit, slots }) {
    const offcanvasRef = ref()
    const visible = ref(props.visible)

    watch(
      () => props.visible,
      () => {
        visible.value = props.visible
      }
    )

    watch(visible, () => {
      if (visible.value && !props.scroll) {
        document.body.style.overflow = 'hidden'
        document.body.style.paddingRight = '0px'
        return
      }

      if (!props.scroll) {
        document.body.style.removeProperty('overflow')
        document.body.style.removeProperty('padding-right')
      }
    })

    // Restore the body state if the offcanvas is destroyed while still open
    onUnmounted(() => {
      visible.value &&
        !props.scroll &&
        (document.body.style.removeProperty('overflow'), document.body.style.removeProperty('padding-right'))
    })

    const handleEnter = (el, done) => {
      emit('show')
      executeAfterTransition(() => done(), el)
      setTimeout(() => {
        el.classList.add('show')
      }, 1)
    }

    const handleAfterEnter = () => {
      offcanvasRef.value.focus()
    }

    const handleLeave = (el, done) => {
      executeAfterTransition(() => done(), el)
      el.classList.add('hiding')
    }

    const handleAfterLeave = el => {
      el.classList.remove('show', 'hiding')
    }

    const handleDismiss = () => {
      visible.value = false
      emit('hide')
    }

    const handleBackdropDismiss = () => {
      props.backdrop !== 'static' && handleDismiss()
    }

    const handleKeyDown = event => {
      event.key === 'Escape' && props.keyboard && handleDismiss()
    }

    return () => [
      h(CFocusTrap, { active: visible.value && !!props.backdrop }, () =>
        h(
          Transition,
          {
            appear: visible.value,
            css: false,
            onEnter: (el, done) => handleEnter(el, done),
            onAfterEnter: () => handleAfterEnter(),
            onLeave: (el, done) => handleLeave(el, done),
            onAfterLeave: el => handleAfterLeave(el)
          },
          // Directive is bound to props.visible (not the local ref), as in the dist
          () =>
            withDirectives(
              h(
                'div',
                {
                  ...attrs,
                  class: [
                    {
                      [`offcanvas${typeof props.responsive === 'boolean' ? '' : '-' + props.responsive}`]: props.responsive,
                      [`offcanvas-${props.placement}`]: props.placement
                    },
                    attrs.class
                  ],
                  onKeydown: event => handleKeyDown(event),
                  ref: offcanvasRef,
                  role: 'dialog',
                  tabindex: -1,
                  ...(props.dark && { 'data-theme': 'dark' })
                },
                slots.default && slots.default()
              ),
              [[vCVisible, props.visible]]
            )
        )
      ),
      props.backdrop &&
        h(CBackdrop, {
          class: 'offcanvas-backdrop',
          onClick: handleBackdropDismiss,
          visible: visible.value
        })
    ]
  }
})
</script>
