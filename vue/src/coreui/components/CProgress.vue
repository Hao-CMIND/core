<script>
import { defineComponent, h, inject } from 'vue'
import CProgressBar from './CProgressBar.vue'
import { colorPropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CProgress',
  props: {
    animated: Boolean,
    color: colorPropOptions,
    height: Number,
    progressBarClassName: String,
    thin: Boolean,
    value: { type: Number, default: 0 },
    variant: { type: String, validator: value => value === 'striped' },
    white: Boolean
  },
  setup(props, { slots }) {
    const stacked = inject('stacked', false)

    return () =>
      h(
        'div',
        {
          class: ['progress', { 'progress-thin': props.thin, 'progress-white': props.white }],
          style: {
            ...(props.height ? { height: `${props.height}px` } : {}),
            ...(stacked ? { width: `${props.value}%` } : {})
          },
          ...(props.value !== undefined && {
            role: 'progressbar',
            'aria-valuenow': props.value,
            'aria-valuemin': 0,
            'aria-valuemax': 100
          })
        },
        slots.default && slots.default().some(vnode => vnode.type.name === 'CProgressBar')
          ? slots
              .default()
              .map(vnode =>
                vnode.type.name === 'CProgressBar'
                  ? h(vnode, {
                      ...(props.animated && { animated: props.animated }),
                      ...(props.color && { color: props.color }),
                      ...(props.value && { value: props.value }),
                      ...(props.variant && { variant: props.variant })
                    })
                  : vnode
              )
          : h(
              CProgressBar,
              {
                ...(props.progressBarClassName && { class: props.progressBarClassName }),
                animated: props.animated,
                color: props.color,
                value: props.value,
                variant: props.variant
              },
              () => slots.default && slots.default()
            )
      )
  }
})
</script>
