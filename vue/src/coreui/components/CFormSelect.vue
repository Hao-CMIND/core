<script>
import { defineComponent, h } from 'vue'
import CFormControlWrapper from './CFormControlWrapper.vue'

export default defineComponent({
  name: 'CFormSelect',
  props: {
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    floatingLabel: String,
    htmlSize: Number,
    id: String,
    invalid: Boolean,
    label: String,
    modelValue: {
      type: [String, Array]
    },
    multiple: Boolean,
    options: Array,
    size: {
      type: String,
      validator: (value) => ['sm', 'lg'].includes(value)
    },
    text: String,
    tooltipFeedback: Boolean,
    valid: Boolean
  },
  emits: ['change', 'update:modelValue'],
  setup(props, { attrs, emit, slots }) {
    const handleChange = (event) => {
      const target = event.target
      const selected = Array.from(target.options)
        .filter((option) => option.selected)
        .map((option) => option.value)
      emit('change', event)
      emit('update:modelValue', target.multiple ? selected : selected[0])
    }

    return () =>
      h(
        CFormControlWrapper,
        {
          ...(typeof attrs['aria-describedby'] === 'string' && { describedby: attrs['aria-describedby'] }),
          feedback: props.feedback,
          feedbackInvalid: props.feedbackInvalid,
          feedbackValid: props.feedbackValid,
          floatingLabel: props.floatingLabel,
          id: props.id,
          invalid: props.invalid,
          label: props.label,
          text: props.text,
          tooltipFeedback: props.tooltipFeedback,
          valid: props.valid
        },
        {
          default: () =>
            h(
              'select',
              {
                id: props.id,
                ...attrs,
                class: [
                  'form-select',
                  {
                    [`form-select-${props.size}`]: props.size,
                    'is-invalid': props.invalid,
                    'is-valid': props.valid
                  },
                  attrs.class
                ],
                multiple: props.multiple,
                onChange: (event) => handleChange(event),
                size: props.htmlSize,
                ...(props.modelValue && !props.multiple && { value: props.modelValue })
              },
              props.options
                ? props.options.map((option) =>
                    h(
                      'option',
                      {
                        ...(typeof option === 'object' && {
                          ...(option.disabled && { disabled: option.disabled }),
                          ...(option.selected && { selected: option.selected }),
                          ...(option.value !== undefined && {
                            value: option.value,
                            ...(props.modelValue && props.multiple && props.modelValue.includes(option.value) && { selected: true })
                          })
                        })
                      },
                      typeof option === 'string' ? option : option.label
                    )
                  )
                : slots.default && slots.default()
            ),
          ...(slots.feedback && { feedback: () => slots.feedback && slots.feedback() }),
          ...(slots.feedbackInvalid && { feedbackInvalid: () => slots.feedbackInvalid && slots.feedbackInvalid() }),
          // Quirk (kept from dist): the feedbackValid slot renders slots.feedbackInvalid
          ...(slots.feedbackValid && { feedbackValid: () => slots.feedbackInvalid && slots.feedbackInvalid() }),
          ...(slots.label && { label: () => slots.label && slots.label() }),
          ...(slots.text && { text: () => slots.text && slots.text() })
        }
      )
  }
})
</script>
