<script>
import { defineComponent, h, onMounted, onUnmounted, onUpdated, ref, watch } from 'vue'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { isRTL } from '../utils/isRTL.js'

const useIntersectionObserver = elementRef => {
  const isIntersecting = ref(false)
  const observer = ref()

  onMounted(() => {
    observer.value = new IntersectionObserver(([entry]) => {
      isIntersecting.value = entry.isIntersecting
    })
    elementRef.value && observer.value.observe(elementRef.value)
  })

  onUnmounted(() => {
    observer.value?.disconnect()
  })

  return isIntersecting
}

export default defineComponent({
  name: 'CTimePickerRollCol',
  props: {
    ariaLabel: String,
    columnIndex: Number,
    columnRefs: {
      type: Array,
      default: () => []
    },
    elements: {
      type: Array,
      required: true
    },
    selected: [Number, String, null],
    setColumnRef: Function
  },
  emits: ['click'],
  setup(props, { emit }) {
    const isFirstScroll = ref(true)
    const colRef = ref()
    const isIntersecting = useIntersectionObserver(colRef)

    const scrollToSelected = () => {
      const selectedEl = colRef.value?.querySelector('.selected')
      if (isIntersecting.value && selectedEl && selectedEl instanceof HTMLElement) {
        colRef.value?.scrollTo({
          top: selectedEl.offsetTop,
          behavior: isFirstScroll.value ? 'instant' : 'smooth'
        })
      }
    }

    watch(isIntersecting, () => {
      scrollToSelected()
      if (isIntersecting.value) {
        isFirstScroll.value = false
      }
    })

    watch(
      colRef,
      () => {
        if (props.columnIndex !== undefined && props.setColumnRef) {
          props.setColumnRef(props.columnIndex, colRef.value || null)
        }
      },
      { immediate: true }
    )

    onUpdated(() => {
      scrollToSelected()
    })

    const focusNext = () => {
      if (
        props.columnRefs &&
        props.columnIndex !== undefined &&
        props.columnIndex < props.columnRefs.length - 1
      ) {
        props.columnRefs[props.columnIndex + 1]
          ?.querySelector('.time-picker-roll-cell[tabindex="0"]')
          ?.focus()
      }
    }

    const focusPrev = () => {
      if (
        props.columnRefs &&
        props.columnIndex !== undefined &&
        props.columnIndex > 0
      ) {
        props.columnRefs[props.columnIndex - 1]
          ?.querySelector('.time-picker-roll-cell[tabindex="0"]')
          ?.focus()
      }
    }

    const handleKeydown = (event, val) => {
      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault()
        emit('click', val)
        focusNext()
        return
      }
      if (colRef.value && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
        event.preventDefault()
        const target = event.target
        const cells = [...colRef.value.querySelectorAll('.time-picker-roll-cell')]
        getNextActiveElement(cells, target, event.key === 'ArrowDown', true)?.focus()
        return
      }
      if (colRef.value && (event.key === 'Home' || event.key === 'End')) {
        event.preventDefault()
        const cells = [...colRef.value.querySelectorAll('.time-picker-roll-cell')]
        cells[event.key === 'Home' ? 0 : cells.length - 1]?.focus()
        return
      }
      if (colRef.value && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault()
        const rtl = isRTL(colRef.value)
        ;(event.key === 'ArrowLeft' && !rtl) || (event.key === 'ArrowRight' && rtl)
          ? focusPrev()
          : focusNext()
      }
    }

    return () =>
      h(
        'div',
        {
          class: 'time-picker-roll-col',
          onFocusout: event => {
            const currentTarget = event.currentTarget
            const relatedTarget = event.relatedTarget
            if (currentTarget && (!relatedTarget || !currentTarget.contains(relatedTarget))) {
              scrollToSelected()
            }
          },
          ref: colRef,
          role: 'listbox',
          'aria-label': props.ariaLabel
        },
        props.elements.map((item, index) => {
          const isSelected = item.value === props.selected
          return h(
            'div',
            {
              class: ['time-picker-roll-cell', { selected: isSelected }],
              onClick: () => emit('click', item.value),
              onKeydown: event => handleKeydown(event, item.value),
              role: 'option',
              tabindex: isSelected ? 0 : props.selected ? -1 : index === 0 ? 0 : -1,
              'aria-label': item.label.toString(),
              'aria-selected': isSelected
            },
            item.label
          )
        })
      )
  }
})
</script>
