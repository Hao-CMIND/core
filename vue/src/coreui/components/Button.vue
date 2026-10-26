<script>
import { defineComponent, h, ref, watch } from 'vue'
import { colorPropOptions, shapePropOptions } from '../utils/props.js'

export default defineComponent({
  name: 'CButton',
  props: {
    active: Boolean,
    as: { type: String, default: 'button' },
    color: colorPropOptions,
    disabled: Boolean,
    href: String,
    shape: shapePropOptions,
    size: { type: String, validator: value => ['sm', 'lg'].includes(value) },
    toggle: Boolean,
    type: {
      type: String,
      default: 'button',
      validator: value => ['button', 'submit', 'reset'].includes(value)
    },
    variant: { type: String, validator: value => ['ghost', 'outline'].includes(value) }
  },
  emits: ['click'],
  setup(props, { emit, slots }) {
    const tag = props.href ? 'a' : props.as
    const active = ref(props.active)

    watch(
      () => props.active,
      () => {
        active.value = props.active
      }
    )

    const handleClick = event => {
      if (props.disabled) {
        return
      }

      if (props.toggle) {
        event.preventDefault()
        active.value = !active.value
      }

      emit('click', event)
    }

    return () =>
      h(
        tag,
        {
          class: [
            'btn',
            {
              [`btn-${props.variant}-${props.color}`]: props.color && props.variant,
              [`btn-${props.variant}`]: !props.color && props.variant,
              [`btn-${props.color}`]: props.color && !props.variant,
              [`btn-${props.size}`]: props.size,
              active: active.value,
              disabled: props.disabled
            },
            props.shape
          ],
          ...(props.toggle && { 'aria-pressed': active.value }),
          ...(tag === 'a' && props.disabled && { 'aria-disabled': true, tabIndex: -1 }),
          ...(tag === 'a' && props.href && { href: props.href }),
          ...((tag === 'button' || tag === 'input') && {
            type: props.type,
            disabled: props.disabled
          }),
          onClick: handleClick
        },
        slots.default && slots.default()
      )
  }
})
</script>
