<script>
import { defineComponent, h, onUnmounted, provide, ref, Transition, vShow, watch, withDirectives } from 'vue'
import { executeAfterTransition } from '../utils/transition.js'
import CConditionalTeleport from './CConditionalTeleport.vue'
import CBackdrop from './CBackdrop.vue'
import CFocusTrap from './CFocusTrap.vue'

export default defineComponent({
  name: 'CModal',
  inheritAttrs: false,
  props: {
    alignment: {
      default: 'top',
      validator: value => ['top', 'center'].includes(value)
    },
    backdrop: {
      type: [Boolean, String],
      default: true,
      validator: value => (typeof value === 'string' ? ['static'].includes(value) : typeof value === 'boolean')
    },
    container: { type: [Object, String], default: 'body' },
    contentClassName: String,
    focus: { type: Boolean, default: true },
    fullscreen: {
      type: [Boolean, String],
      validator: value =>
        typeof value === 'string' ? ['sm', 'md', 'lg', 'xl', 'xxl'].includes(value) : typeof value === 'boolean'
    },
    keyboard: { type: Boolean, default: true },
    scrollable: Boolean,
    size: { type: String, validator: value => ['sm', 'lg', 'xl'].includes(value) },
    teleport: { type: Boolean, default: false },
    transition: { type: Boolean, default: true },
    unmountOnClose: { type: Boolean, default: true },
    visible: Boolean
  },
  emits: ['close', 'close-prevented', 'show'],
  setup(props, { slots, attrs, emit }) {
    const activeElementRef = ref()
    const modalRef = ref()
    const modalContentRef = ref()
    const visible = ref(props.visible)

    watch(
      () => props.visible,
      () => {
        visible.value = props.visible
      }
    )

    // Restore the body state if the modal is destroyed while still open
    onUnmounted(() => {
      visible.value &&
        (document.body.classList.remove('modal-open'),
        document.body.style.removeProperty('overflow'),
        document.body.style.removeProperty('padding-right'))
    })

    const handleEnter = (el, done) => {
      activeElementRef.value = document.activeElement
      executeAfterTransition(() => done(), el)
      document.body.classList.add('modal-open')
      document.body.style.overflow = 'hidden'
      document.body.style.paddingRight = '0px'
      el.style.display = 'block'
      setTimeout(() => {
        el.classList.add('show')
      }, 1)
      emit('show')
    }

    const handleAfterEnter = () => {
      props.focus && modalRef.value?.focus()
      window.addEventListener('mousedown', handleMouseDown)
      window.addEventListener('keydown', handleKeyDown)
    }

    const handleLeave = (el, done) => {
      executeAfterTransition(() => done(), el)
      document.body.classList.remove('modal-open')
      document.body.style.removeProperty('overflow')
      document.body.style.removeProperty('padding-right')
      document.body.className === '' && document.body.removeAttribute('class')
      el.classList.remove('show')
      emit('close')
    }

    const handleAfterLeave = el => {
      activeElementRef.value?.focus({ preventScroll: true })
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('keydown', handleKeyDown)
      el.style.display = 'none'
    }

    const handleDismiss = () => {
      if (props.backdrop === 'static') {
        modalRef.value.classList.add('modal-static')
        emit('close-prevented')
        setTimeout(() => {
          modalRef.value.classList.remove('modal-static')
        }, 300)
        return
      }

      visible.value = false
    }

    const handleKeyDown = event => {
      event.key === 'Escape' && props.keyboard && handleDismiss()
    }

    const handleMouseDown = event => {
      window.addEventListener('mouseup', () => handleMouseUp(event), { once: true })
    }

    const handleMouseUp = event => {
      // only clicks inside the modal element (its backdrop area) dismiss it; a static/inline
      // modal (position-static, no backdrop) must not close on clicks elsewhere in the page
      modalContentRef.value &&
        modalRef.value?.contains(event.target) &&
        !modalContentRef.value.contains(event.target) &&
        handleDismiss()
    }

    provide('visible', visible)

    const renderModal = () =>
      h(
        'div',
        {
          ...attrs,
          class: ['modal', { fade: props.transition }, attrs.class],
          ...(visible.value ? { 'aria-modal': true, role: 'dialog' } : { 'aria-hidden': 'true' }),
          ref: modalRef
        },
        h(
          'div',
          {
            class: [
              'modal-dialog',
              {
                'modal-dialog-centered': props.alignment === 'center',
                [`modal-fullscreen-${props.fullscreen}-down`]: props.fullscreen && typeof props.fullscreen === 'string',
                'modal-fullscreen': props.fullscreen && typeof props.fullscreen === 'boolean',
                'modal-dialog-scrollable': props.scrollable,
                [`modal-${props.size}`]: props.size
              }
            ]
          },
          h(CFocusTrap, { active: props.focus }, () =>
            h('div', { class: ['modal-content', props.contentClassName], ref: modalContentRef }, slots.default && slots.default())
          )
        )
      )

    return () =>
      h(
        CConditionalTeleport,
        { container: props.container, teleport: props.teleport },
        {
          default: () => [
            h(
              Transition,
              {
                css: false,
                onEnter: (el, done) => handleEnter(el, done),
                onAfterEnter: () => handleAfterEnter(),
                onLeave: (el, done) => handleLeave(el, done),
                onAfterLeave: el => handleAfterLeave(el)
              },
              () => (props.unmountOnClose ? visible.value && renderModal() : withDirectives(renderModal(), [[vShow, visible.value]]))
            ),
            props.backdrop && h(CBackdrop, { class: 'modal-backdrop', visible: visible.value })
          ]
        }
      )
  }
})
</script>
