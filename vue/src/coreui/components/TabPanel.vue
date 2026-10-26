<script>
import { defineComponent, h, inject, ref, Transition, vShow, watch, withDirectives } from 'vue'
import { executeAfterTransition } from '../utils/transition.js'

export default defineComponent({
  name: 'CTabPanel',
  props: {
    itemKey: { type: [Number, String], required: true },
    transition: { type: Boolean, default: true },
    visible: { type: Boolean, default: false }
  },
  emits: ['hide', 'show'],
  setup(props, { slots, emit }) {
    const activeItemKey = inject('activeItemKey')
    // Quirk: `id` is a plain string provided by CTabs (useId), not a ref
    const id = inject('id')
    const tabPaneRef = ref()
    const firstRender = ref(true)
    const isVisible = ref()

    watch(
      () => props.visible,
      () => {
        isVisible.value = props.visible
      },
      { immediate: true }
    )

    watch(
      activeItemKey,
      () => {
        isVisible.value = activeItemKey.value === props.itemKey
      },
      { immediate: true }
    )

    const handleEnter = (el, done) => {
      firstRender.value = false
      emit('show')
      setTimeout(() => {
        executeAfterTransition(() => done(), el)
        el.classList.add('show')
      }, 1)
    }

    const handleLeave = (el, done) => {
      firstRender.value = false
      emit('hide')
      el.classList.remove('show')
      executeAfterTransition(() => done(), el)
    }

    return () =>
      h(
        Transition,
        {
          onEnter: (el, done) => handleEnter(el, done),
          onLeave: (el, done) => handleLeave(el, done)
        },
        () =>
          withDirectives(
            h(
              'div',
              {
                class: [
                  'tab-pane',
                  {
                    active: isVisible.value,
                    fade: props.transition,
                    show: firstRender.value && isVisible.value
                  }
                ],
                id: `${props.itemKey}-tab-panel-${id}`,
                role: 'tabpanel',
                'aria-labelledby': `${props.itemKey}-tab-${id}`,
                tabindex: 0,
                ref: tabPaneRef
              },
              slots.default && slots.default()
            ),
            [[vShow, isVisible.value]]
          )
      )
  }
})
</script>
