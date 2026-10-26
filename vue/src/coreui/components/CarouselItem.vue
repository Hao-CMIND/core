<script>
import { defineComponent, h, inject, ref, toRefs, watch } from 'vue'

export default defineComponent({
  name: 'CCarouselItem',
  props: {
    active: { type: Boolean, default: false },
    direction: { type: String, default: 'next' },
    interval: { type: [Boolean, Number], default: false },
  },
  setup(props, { slots }) {
    const itemRef = ref()
    const { active } = toRefs(props)
    const orderClass = ref()
    const directionalClass = ref()
    const activeClass = ref(active.value && 'active')
    const setAnimating = inject('setAnimating')
    const setCustomInterval = inject('setCustomInterval')

    watch(active, (currentActive, previousActive) => {
      if (currentActive && setCustomInterval) {
        setCustomInterval(props.interval)
      }
      if (!previousActive && currentActive) {
        directionalClass.value = `carousel-item-${props.direction}`
        if (setCustomInterval) {
          setCustomInterval(props.interval)
        }
      }
      setTimeout(() => {
        if (previousActive && !currentActive) {
          activeClass.value = 'active'
        }
        orderClass.value = `carousel-item-${props.direction === 'next' ? 'start' : 'end'}`
      }, 0)

      itemRef.value?.addEventListener('transitionstart', () => {
        setAnimating?.(true)
      })
      itemRef.value?.addEventListener('transitionend', () => {
        setAnimating?.(false)
        if (currentActive) {
          orderClass.value = ''
          directionalClass.value = ''
          activeClass.value = 'active'
        } else {
          orderClass.value = ''
          directionalClass.value = ''
          activeClass.value = ''
        }
      })
    })

    return () =>
      h(
        'div',
        {
          class: ['carousel-item', activeClass.value, orderClass.value, directionalClass.value],
          ref: itemRef,
        },
        slots.default && slots.default(),
      )
  },
})
</script>
