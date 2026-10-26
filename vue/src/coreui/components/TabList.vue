<script>
import { defineComponent, h, ref } from 'vue'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'

export default defineComponent({
  name: 'CTabList',
  props: {
    layout: {
      type: String,
      validator: value => ['fill', 'justified'].includes(value)
    },
    variant: {
      type: String,
      validator: value => ['enclosed', 'enclosed-pills', 'pills', 'tabs', 'underline', 'underline-border'].includes(value)
    }
  },
  setup(props, { slots }) {
    const tabListRef = ref()

    const handleKeydown = event => {
      if (
        tabListRef.value &&
        (event.key === 'ArrowDown' ||
          event.key === 'ArrowUp' ||
          event.key === 'ArrowLeft' ||
          event.key === 'ArrowRight' ||
          event.key === 'Home' ||
          event.key === 'End')
      ) {
        event.preventDefault()
        const target = event.target
        const items = Array.from(tabListRef.value.querySelectorAll('.nav-link:not(.disabled):not(:disabled)'))
        let nextActiveElement

        if (event.key === 'Home' || event.key === 'End') {
          nextActiveElement = event.key === 'End' ? items.at(-1) : items[0]
        } else {
          nextActiveElement = getNextActiveElement(
            items,
            target,
            event.key === 'ArrowDown' || event.key === 'ArrowRight',
            true
          )
        }

        if (nextActiveElement) {
          nextActiveElement.focus({ preventScroll: true })
        }
      }
    }

    return () =>
      h(
        'div',
        {
          class: [
            'nav',
            props.variant === 'enclosed-pills' && 'nav-enclosed',
            {
              [`nav-${props.layout}`]: props.layout,
              [`nav-${props.variant}`]: props.variant
            }
          ],
          role: 'tablist',
          onKeydown: event => handleKeydown(event),
          ref: tabListRef
        },
        slots.default && slots.default()
      )
  }
})
</script>
