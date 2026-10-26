<script>
import { defineComponent, h, ref, Transition, withDirectives } from 'vue'
import { vCVisible } from '../directives/vcVisible.js'
import { executeAfterTransition } from '../utils/transition.js'

export default defineComponent({
  name: 'CCollapse',
  props: {
    horizontal: Boolean,
    visible: Boolean
  },
  emits: ['hide', 'show'],
  setup(props, { slots, emit }) {
    const collapsing = ref(false)
    const show = ref(props.visible)

    const handleBeforeEnter = () => {
      collapsing.value = true
    }

    const handleEnter = (el, done) => {
      emit('show')

      setTimeout(() => {
        executeAfterTransition(() => done(), el)
        if (props.horizontal) {
          el.style.width = `${el.scrollWidth}px`
          return
        }
        el.style.height = `${el.scrollHeight}px`
      }, 1)
    }

    const handleAfterEnter = el => {
      show.value = true
      collapsing.value = false
      el.style.removeProperty(props.horizontal ? 'width' : 'height')
    }

    const handleBeforeLeave = el => {
      collapsing.value = true
      show.value = false
      if (props.horizontal) {
        el.style.width = `${el.scrollWidth}px`
        return
      }
      el.style.height = `${el.scrollHeight}px`
    }

    const handleLeave = (el, done) => {
      emit('hide')

      setTimeout(() => {
        executeAfterTransition(() => done(), el)
        if (props.horizontal) {
          el.style.width = '0px'
          return
        }
        el.style.height = '0px'
      }, 1)
    }

    const handleAfterLeave = el => {
      collapsing.value = false
      el.style.removeProperty(props.horizontal ? 'width' : 'height')
    }

    return () =>
      h(
        Transition,
        {
          css: false,
          onBeforeEnter: () => handleBeforeEnter(),
          onEnter: (el, done) => handleEnter(el, done),
          onAfterEnter: el => handleAfterEnter(el),
          onBeforeLeave: el => handleBeforeLeave(el),
          onLeave: (el, done) => handleLeave(el, done),
          onAfterLeave: el => handleAfterLeave(el)
        },
        () =>
          withDirectives(
            h(
              'div',
              {
                class: [
                  collapsing.value ? 'collapsing' : 'collapse',
                  { 'collapse-horizontal': props.horizontal, show: show.value }
                ]
              },
              slots.default && slots.default()
            ),
            [[vCVisible, props.visible]]
          )
      )
  }
})
</script>
