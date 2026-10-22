<script>
import { defineComponent, h } from 'vue'
import CFormLabel from './CFormLabel.vue'

export default defineComponent({
  name: 'CFormRange',
  props: {
    disabled: Boolean,
    label: String,
    max: Number,
    min: Number,
    modelValue: String,
    readonly: Boolean,
    step: Number,
    value: Number
  },
  emits: ['change', 'update:modelValue'],
  setup(props, { attrs, emit, slots }) {
    const handleChange = event => {
      const target = event.target
      emit('change', event)
      emit('update:modelValue', target.value)
    }

    return () => [
      props.label &&
        h(CFormLabel, { for: attrs.id }, { default: () => (slots.label && slots.label()) || props.label }),
      h(
        'input',
        {
          ...attrs,
          class: 'form-range',
          disabled: props.disabled,
          max: props.max,
          min: props.min,
          onChange: event => handleChange(event),
          readonly: props.readonly,
          step: props.step,
          type: 'range',
          value: props.modelValue ?? props.value
        },
        slots.default && slots.default()
      )
    ]
  }
})
</script>
