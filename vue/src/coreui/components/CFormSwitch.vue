<script>
import { defineComponent, h } from 'vue'
import CFormLabel from './CFormLabel.vue'

export default defineComponent({
  name: 'CFormSwitch',
  inheritAttrs: false,
  props: {
    id: String,
    invalid: Boolean,
    label: String,
    modelValue: [Boolean, String],
    reverse: Boolean,
    size: {
      type: String,
      validator: value => ['lg', 'xl'].includes(value)
    },
    type: { type: String, default: 'checkbox' },
    valid: Boolean
  },
  emits: ['change', 'update:modelValue'],
  setup(props, { attrs, emit }) {
    const handleChange = event => {
      const target = event.target
      emit('change', event)
      emit('update:modelValue', target.checked)
    }

    return () =>
      h(
        'div',
        {
          class: [
            'form-check form-switch',
            {
              'form-check-reverse': props.reverse,
              [`form-switch-${props.size}`]: props.size,
              'is-invalid': props.invalid,
              'is-valid': props.valid
            }
          ]
        },
        [
          h('input', {
            ...attrs,
            ...(props.modelValue && { checked: props.modelValue }),
            class: ['form-check-input', { 'is-invalid': props.invalid, 'is-valid': props.valid }, attrs.class],
            id: props.id,
            onChange: event => handleChange(event),
            type: props.type
          }),
          props.label &&
            h(
              CFormLabel,
              {
                ...(props.id && { for: props.id }),
                class: 'form-check-label'
              },
              { default: () => props.label }
            )
        ]
      )
  }
})
</script>
