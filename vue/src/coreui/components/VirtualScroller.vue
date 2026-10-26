<script>
import { cloneVNode, computed, defineComponent, h, onMounted, ref } from 'vue'

export default defineComponent({
  name: 'CVirtualScroller',
  props: {
    visibleItems: { type: Number, default: 10 }
  },
  setup(props, { slots }) {
    const scrollerRef = ref()
    const contentRef = ref()
    const currentIndex = ref(1)
    const itemHeight = ref(0)
    const itemCount = ref(0)
    const paddingTop = ref(0)

    const preloadCount = computed(() => Math.floor(props.visibleItems / 2))
    const contentHeight = computed(() => itemCount.value * itemHeight.value + 2 * paddingTop.value)
    const scrollerHeight = computed(() => Math.min(props.visibleItems, itemCount.value) * itemHeight.value + 2 * paddingTop.value)

    onMounted(() => {
      if (scrollerRef.value) {
        paddingTop.value = Number.parseFloat(getComputedStyle(scrollerRef.value).paddingTop)
        scrollerRef.value.dispatchEvent(new CustomEvent('scroll'))
      }
    })

    const handleScroll = scrollTop => {
      currentIndex.value = itemHeight.value && Math.max(Math.ceil(scrollTop / itemHeight.value), 1)
    }

    return () => {
      const defaultSlot = slots.default
        ? Array.isArray(slots.default()[0].children)
          ? slots.default()[0].children
          : slots.default()
        : []

      itemCount.value = defaultSlot && defaultSlot.length > 0 ? defaultSlot.length : 0

      return h(
        'div',
        {
          class: ['virtual-scroller'],
          onScroll: event => handleScroll(event.target.scrollTop),
          style: { height: `${scrollerHeight.value}px`, overflowY: 'auto' },
          ref: scrollerRef
        },
        h(
          'div',
          {
            class: 'virtual-scroller-content',
            style: { height: `${contentHeight.value}px` },
            ref: contentRef
          },
          defaultSlot.map(
            (vnode, index) =>
              index + 1 > Math.max(currentIndex.value - preloadCount.value, 0) &&
              index + 1 <= currentIndex.value + props.visibleItems + preloadCount.value &&
              cloneVNode(vnode, {
                class: [
                  {
                    'virtual-scroller-item-preload': index + 1 > currentIndex.value + props.visibleItems || index + 1 < currentIndex.value
                  }
                ],
                style: {
                  ...(currentIndex.value > preloadCount.value && {
                    transform: `translateY(${(currentIndex.value - preloadCount.value) * itemHeight.value}px)`
                  })
                },
                ref: el => {
                  itemHeight.value === 0 &&
                    el &&
                    el.offsetHeight &&
                    (itemHeight.value =
                      el.offsetHeight +
                      Number.parseFloat(getComputedStyle(el).marginTop) +
                      Number.parseFloat(getComputedStyle(el).marginBottom))
                }
              })
          )
        )
      )
    }
  }
})
</script>
