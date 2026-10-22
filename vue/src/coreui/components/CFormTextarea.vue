<script>
import { defineComponent, h } from 'vue'
import CFormControlWrapper from './CFormControlWrapper.vue'

export default defineComponent({
  name: 'CFormTextarea',
  props: {
    disabled: Boolean,
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    floatingLabel: String,
    id: String,
    invalid: Boolean,
    label: String,
    modelValue: String,
    plainText: Boolean,
    readonly: Boolean,
    text: String,
    tooltipFeedback: Boolean,
    valid: Boolean
  },
  emits: ['change', 'input', 'update:modelValue'],
  setup(props, { attrs, emit, slots }) {
    const handleChange = (event) => {
      const target = event.target
      emit('change', event)
      emit('update:modelValue', target.value)
    }

    const handleInput = (event) => {
      const target = event.target
      emit('input', event)
      emit('update:modelValue', target.value)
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
              'textarea',
              {
                id: props.id,
                ...attrs,
                disabled: props.disabled,
                readonly: props.readonly,
                class: [
                  props.plainText ? 'form-control-plaintext' : 'form-control',
                  {
                    'is-invalid': props.invalid,
                    'is-valid': props.valid
                  },
                  attrs.class
                ],
                onChange: (event) => handleChange(event),
                onInput: (event) => handleInput(event),
                ...(props.modelValue && { value: props.modelValue })
              },
              slots.default && slots.default()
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
