<script>
import { defineComponent, h, nextTick, onMounted, ref } from 'vue'
import CSpinner from './CSpinner.vue'

export default defineComponent({
  name: 'CElementCover',
  props: {
    boundaries: Array,
    opacity: {
      type: Number,
      default: 0.4
    }
  },
  setup(props, { slots }) {
    const rootRef = ref()
    const customStyle = ref({})

    const getBoundaries = () => {
      // Note: `rootRef === null` check preserved as-is from original source
      if (!props.boundaries || rootRef === null) {
        return {}
      }
      const parent = rootRef.value?.parentElement
      if (!parent) {
        return {}
      }
      const parentRect = parent.getBoundingClientRect()
      const boundariesStyle = {}

      props.boundaries.forEach(({ sides, query }) => {
        const el = parent.querySelector(query)
        if (!el || !sides) {
          return
        }
        const elRect = el.getBoundingClientRect()
        sides.forEach(side => {
          const diff = Math.abs(elRect[side] - parentRect[side])
          boundariesStyle[side] = `${diff}px`
        })
      })

      return boundariesStyle
    }

    const coverStyle = {
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      position: 'absolute',
      'z-index': 2,
      'background-color': `rgba(255,255,255,${props.opacity})`
    }

    onMounted(() => {
      nextTick(() => {
        customStyle.value = getBoundaries()
      })
    })

    return () =>
      h(
        'div',
        {
          style: {
            ...coverStyle,
            ...customStyle.value
          },
          ref: rootRef
        },
        h(
          'div',
          {
            style: {
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translateX(-50%) translateY(-50%)'
            }
          },
          slots.default ? slots.default() : h(CSpinner, { variant: 'grow', color: 'primary' })
        )
      )
  }
})
</script>
