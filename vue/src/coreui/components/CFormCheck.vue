<script>
import { computed, defineComponent, h } from 'vue'
import CFormControlValidation from './CFormControlValidation.vue'
import CFormLabel from './CFormLabel.vue'
import CButton from './CButton.vue'

export default defineComponent({
  name: 'CFormCheck',
  inheritAttrs: false,
  props: {
    button: Object,
    falseValue: String,
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    hitArea: {
      type: String,
      validator: value => ['full'].includes(value)
    },
    id: String,
    indeterminate: Boolean,
    inline: Boolean,
    invalid: Boolean,
    label: String,
    // Quirk: `value: undefined` is not a valid prop option; kept as in the original dist
    modelValue: { type: [Array, Boolean, String], value: undefined },
    reverse: Boolean,
    tooltipFeedback: Boolean,
    trueValue: String,
    type: { type: String, default: 'checkbox' },
    valid: Boolean,
    value: String
  },
  emits: ['change', 'update:modelValue'],
  setup(props, { attrs, emit, slots }) {
    const handleChange = event => {
      const target = event.target
      emit('change', event)

      if (props.falseValue && props.trueValue) {
        emit('update:modelValue', target.checked ? props.trueValue : props.falseValue)
        return
      }

      if (props.value && Array.isArray(props.modelValue)) {
        props.modelValue.includes(props.value)
          ? emit(
              'update:modelValue',
              props.modelValue.filter(value => value !== props.value)
            )
          : emit('update:modelValue', [...props.modelValue, props.value])
        return
      }

      if (props.value === undefined) {
        emit('update:modelValue', target.checked)
        return
      }

      props.value &&
        (props.modelValue === undefined || typeof props.modelValue === 'string') &&
        emit('update:modelValue', target.checked ? props.value : undefined)
    }

    const className = [
      'form-check',
      {
        'form-check-inline': props.inline,
        'form-check-reverse': props.reverse,
        'is-invalid': props.invalid,
        'is-valid': props.valid
      },
      attrs.class
    ]

    const inputClassName = [
      props.button ? 'btn-check' : 'form-check-input',
      {
        'is-invalid': props.invalid,
        'is-valid': props.valid,
        'me-2': props.hitArea
      }
    ]

    const isChecked = computed(() =>
      Array.isArray(props.modelValue)
        ? props.modelValue.includes(props.value)
        : typeof props.modelValue === 'string'
          ? props.modelValue === props.value
          : props.modelValue
    )

    const formControl = () =>
      h('input', {
        ...attrs,
        ...(props.modelValue && { checked: isChecked.value }),
        class: inputClassName,
        id: props.id,
        indeterminate: props.indeterminate,
        onChange: event => handleChange(event),
        type: props.type,
        value: props.value
      })

    const formLabel = () =>
      props.button
        ? h(
            CButton,
            {
              as: 'label',
              ...props.button,
              ...(props.id && { for: props.id })
            },
            { default: () => (slots.label && slots.label()) || props.label }
          )
        : h(
            CFormLabel,
            {
              class: 'form-check-label',
              ...(props.id && { for: props.id })
            },
            { default: () => (slots.label && slots.label()) || props.label }
          )

    const formValidation = () =>
      h(CFormControlValidation, {
        describedby: attrs['aria-describedby'],
        feedback: props.feedback,
        feedbackInvalid: props.feedbackInvalid,
        feedbackValid: props.feedbackValid,
        invalid: props.invalid,
        tooltipFeedback: props.tooltipFeedback,
        valid: props.valid
      })

    return () =>
      props.button
        ? [formControl(), (slots.label || props.label) && formLabel(), formValidation()]
        : props.label
          ? props.hitArea
            ? [
                h(
                  CFormLabel,
                  {
                    customClassName: className,
                    ...(props.id && { for: props.id })
                  },
                  [formControl(), props.label]
                ),
                formValidation()
              ]
            : h('div', { class: className }, [formControl(), props.label && formLabel(), formValidation()])
          : formControl()
  }
})
</script>
