<script>
import { defineComponent, h, inject } from 'vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CProgressBar',
  props: {
    animated: Boolean,
    color: colorPropOptions,
    value: { type: Number, default: 0 },
    variant: { type: String, validator: value => value === 'striped' }
  },
  setup(props, { slots }) {
    const stacked = inject('stacked', false)

    return () =>
      h(
        'div',
        {
          class: [
            'progress-bar',
            `bg-${props.color}`,
            {
              [`progress-bar-${props.variant}`]: props.variant,
              'progress-bar-animated': props.animated
            }
          ],
          ...(!stacked && { style: { width: `${props.value}%` } })
        },
        slots.default && slots.default()
      )
  }
})
</script>
