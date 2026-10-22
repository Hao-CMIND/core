<script>
import { defineComponent, h, ref, Transition, watch } from 'vue'
import CCloseButton from './CCloseButton.vue'
import { colorPropOptions } from '../utils/props.js'
import { executeAfterTransition } from '../utils/transition.js'

const onEnter = (el, done) => {
  executeAfterTransition(() => done(), el)
  setTimeout(() => {
    el.classList.add('show')
  }, 1)
}

const onLeave = (el, done) => {
  el.classList.remove('show')
  executeAfterTransition(() => done(), el)
}

export default defineComponent({
  name: 'CAlert',
  inheritAttrs: false,
  props: {
    ariaCloseLabel: { type: String, default: 'Close' },
    color: colorPropOptions,
    dismissible: Boolean,
    transition: { type: Boolean, default: true },
    variant: { type: String, validator: value => value === 'solid' },
    visible: { type: Boolean, default: true }
  },
  emits: ['close', 'closed'],
  setup(props, { attrs, slots, emit }) {
    const alertRef = ref()
    const visible = ref(props.visible)

    watch(
      () => props.visible,
      () => {
        visible.value = props.visible
      }
    )

    const handleAfterLeave = () => {
      emit('closed')
    }

    const handleClose = () => {
      emit('close')
      visible.value = false
    }

    return () =>
      h(
        Transition,
        {
          appear: true,
          css: false,
          onEnter: (el, done) => onEnter(el, done),
          onLeave: (el, done) => onLeave(el, done),
          onAfterLeave: () => handleAfterLeave()
        },
        {
          default: () =>
            visible.value &&
            h(
              'div',
              {
                role: 'alert',
                ...attrs,
                class: [
                  'alert',
                  props.variant === 'solid' ? `bg-${props.color} text-white border-0` : `alert-${props.color}`,
                  {
                    [`alert-${props.color}`]: props.color,
                    'alert-dismissible': props.dismissible,
                    fade: props.transition
                  },
                  attrs.class
                ],
                ref: alertRef
              },
              [
                slots.default && slots.default(),
                props.dismissible &&
                  h(CCloseButton, {
                    'aria-label': props.ariaCloseLabel,
                    onClick: () => handleClose()
                  })
              ]
            )
        }
      )
  }
})
</script>
