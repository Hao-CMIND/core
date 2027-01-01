<script>
import {
  defineComponent,
  h,
  onBeforeMount,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  watch,
} from 'vue'
import { isRTL } from '../utils/isRTL.js'
import { isInViewport } from '../utils/isInViewport.js'

const SWIPE_THRESHOLD = 40
const TOUCH_EVENT = 'touch'
const PEN_EVENT = 'pen'
const POINTER_EVENT_CLASS = 'pointer-event'

class PointerEventsSwipeHandler {
  element
  callbacks
  deltaX = 0
  supportPointerEvents = typeof window !== 'undefined' && !!window.PointerEvent

  constructor(element, callbacks = {}) {
    this.element = element
    this.callbacks = callbacks
    if (element && PointerEventsSwipeHandler.isSupported()) {
      this.initEvents()
    }
  }

  static isSupported() {
    return (
      typeof document !== 'undefined' &&
      ('ontouchstart' in document.documentElement || navigator.maxTouchPoints > 0)
    )
  }

  dispose() {
    this.element.removeEventListener('pointerdown', this.start)
    this.element.removeEventListener('pointerup', this.end)
    this.element.removeEventListener('touchstart', this.start)
    this.element.removeEventListener('touchmove', this.move)
    this.element.removeEventListener('touchend', this.end)
    this.element.classList.remove(POINTER_EVENT_CLASS)
  }

  start = (event) => {
    if (!this.supportPointerEvents) {
      this.deltaX = event.touches[0].clientX
      return
    }
    if (this.eventIsPointerPenTouch(event)) {
      this.deltaX = event.clientX
    }
  }

  move = (event) => {
    this.deltaX =
      event.touches && event.touches.length > 1 ? 0 : event.touches[0].clientX - this.deltaX
  }

  end = (event) => {
    if (this.eventIsPointerPenTouch(event)) {
      this.deltaX = event.clientX - this.deltaX
    }
    this.handleSwipe()
    this.callbacks.onEnd?.()
  }

  handleSwipe() {
    const absDeltaX = Math.abs(this.deltaX)
    if (absDeltaX <= SWIPE_THRESHOLD) return
    const direction = absDeltaX / this.deltaX
    this.deltaX = 0
    if (direction) {
      if (direction > 0) {
        this.callbacks.onRight?.()
      } else {
        this.callbacks.onLeft?.()
      }
    }
  }

  eventIsPointerPenTouch(event) {
    return (
      this.supportPointerEvents &&
      (event.pointerType === PEN_EVENT || event.pointerType === TOUCH_EVENT)
    )
  }

  initEvents() {
    if (this.supportPointerEvents) {
      this.element.addEventListener('pointerdown', this.start)
      this.element.addEventListener('pointerup', this.end)
      this.element.classList.add(POINTER_EVENT_CLASS)
    } else {
      this.element.addEventListener('touchstart', this.start)
      this.element.addEventListener('touchmove', this.move)
      this.element.addEventListener('touchend', this.end)
    }
  }
}

export default defineComponent({
  name: 'CCarousel',
  props: {
    controls: Boolean,
    dark: Boolean,
    index: { type: Number, default: 0 },
    indicators: Boolean,
    interval: { type: [Boolean, Number], default: 5000 },
    pause: {
      type: [Boolean, String],
      default: 'hover',
      validator: (value) => typeof value === 'boolean' || value === 'hover',
    },
    transition: {
      type: String,
      default: 'slide',
      validator: (value) => ['crossfade', 'slide'].includes(value),
    },
    touch: { type: Boolean, default: true },
    wrap: { type: Boolean, default: true },
  },
  emits: ['slide', 'slid'],
  setup(props, { emit, slots }) {
    const carouselRef = ref()
    const activeIndex = ref(props.index)
    const isAnimating = ref(false)
    const currentInterval = ref(props.interval)
    const direction = ref('next')
    const items = ref([])
    const timer = ref()
    const isVisible = ref()
    let swipeHandler

    provide('setAnimating', (value) => {
      isAnimating.value = value
    })
    provide('setCustomInterval', (value) => {
      currentInterval.value = value
    })

    const clearTimer = () => timer.value && clearInterval(timer.value)
    const cycle = () => {
      clearTimer()
      if (typeof props.interval === 'number') {
        timer.value = setTimeout(
          () => nextWhenVisible(),
          typeof currentInterval.value === 'number' ? currentInterval.value : props.interval,
        )
      }
    }

    const slideTo = (targetDirection) => {
      if (isAnimating.value) return
      direction.value = targetDirection
      if (targetDirection === 'next') {
        activeIndex.value = activeIndex.value === items.value.length - 1 ? 0 : activeIndex.value + 1
      } else {
        activeIndex.value = activeIndex.value === 0 ? items.value.length - 1 : activeIndex.value - 1
      }
    }

    const nextWhenVisible = () => {
      if (!document.hidden && carouselRef.value && isInViewport(carouselRef.value)) {
        slideTo('next')
      }
    }

    const to = (targetIndex) => {
      if (activeIndex.value !== targetIndex) {
        if (activeIndex.value < targetIndex) {
          direction.value = 'next'
          activeIndex.value = targetIndex
          return
        }
        if (activeIndex.value > targetIndex) {
          direction.value = 'prev'
          activeIndex.value = targetIndex
        }
      }
    }

    const checkVisibility = () => {
      isVisible.value = !document.hidden && carouselRef.value && isInViewport(carouselRef.value)
    }

    onBeforeMount(() => {
      if (slots.default) {
        const children =
          typeof slots.default()[0].type === 'symbol'
            ? slots.default()[0].children
            : slots.default()
        if (children && Array.isArray(children)) {
          items.value = children.filter((child) => child.type.name === 'CCarouselItem')
        }
      }
    })

    onMounted(() => {
      window.addEventListener('scroll', checkVisibility)
      if (props.touch && carouselRef.value) {
        swipeHandler = new PointerEventsSwipeHandler(carouselRef.value, {
          onLeft: () => slideTo(isRTL(carouselRef.value) ? 'prev' : 'next'),
          onRight: () => slideTo(isRTL(carouselRef.value) ? 'next' : 'prev'),
        })
      }
    })

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', checkVisibility)
      swipeHandler?.dispose()
    })

    watch(isAnimating, () => {
      if (isAnimating.value) {
        emit('slide', activeIndex.value, direction.value)
        return
      }
      emit('slid', activeIndex.value, direction.value)
      if (props.wrap || activeIndex.value < items.value.length - 1) {
        cycle()
      }
    })

    watch(isVisible, () => {
      if (isVisible.value) {
        cycle()
      }
    })

    return () =>
      h(
        'div',
        {
          class: ['carousel slide', props.transition === 'crossfade' && 'carousel-fade'],
          ...(props.dark && { 'data-theme': 'dark' }),
          onmouseover: () => props.pause && clearTimer(),
          onmouseleave: () => cycle(),
          ref: carouselRef,
        },
        [
          props.indicators &&
            h(
              'div',
              { class: 'carousel-indicators' },
              items.value.map((item, idx) =>
                h('button', {
                  type: 'button',
                  id: idx,
                  'data-target': '',
                  ...(activeIndex.value === idx && { class: 'active' }),
                  onClick: () => to(idx),
                }),
              ),
            ),
          h(
            'div',
            { class: 'carousel-inner' },
            items.value.map((item, idx) =>
              h(item, { active: activeIndex.value === idx, direction: direction.value }),
            ),
          ),
          props.controls && [
            h(
              'button',
              {
                type: 'button',
                class: 'carousel-control-prev',
                'data-target': '',
                onClick: () => slideTo('prev'),
              },
              [
                h('span', {
                  class: 'carousel-control-prev-icon',
                  ariaHidden: 'true',
                }),
                h('span', { class: 'visually-hidden' }, 'Previous'),
              ],
            ),
            h(
              'button',
              {
                type: 'button',
                class: 'carousel-control-next',
                'data-target': '',
                onClick: () => slideTo('next'),
              },
              [
                h('span', {
                  class: 'carousel-control-next-icon',
                  ariaHidden: 'true',
                }),
                h('span', { class: 'visually-hidden' }, 'Next'),
              ],
            ),
          ],
        ],
      )
  },
})
</script>
