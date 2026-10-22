<script>
import { defineComponent, h } from 'vue'
import CFormFeedback from './CFormFeedback.vue'

export default defineComponent({
  name: 'CFormControlValidation',
  inheritAttrs: false,
  props: {
    describedby: String,
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    invalid: Boolean,
    tooltipFeedback: Boolean,
    valid: Boolean
  },
  setup(props, { slots }) {
    return () => [
      props.feedback &&
        (props.valid || props.invalid) &&
        h(
          CFormFeedback,
          {
            ...(props.invalid && { id: props.describedby }),
            invalid: props.invalid,
            tooltip: props.tooltipFeedback,
            valid: props.valid
          },
          { default: () => (slots.feedback && slots.feedback()) || props.feedback }
        ),
      (props.feedbackInvalid || slots.feedbackInvalid) &&
        h(
          CFormFeedback,
          { id: props.describedby, invalid: true, tooltip: props.tooltipFeedback },
          { default: () => (slots.feedbackInvalid && slots.feedbackInvalid()) || props.feedbackInvalid }
        ),
      (props.feedbackValid || slots.feedbackValid) &&
        h(
          CFormFeedback,
          { tooltip: props.tooltipFeedback, valid: true },
          { default: () => (slots.feedbackValid && slots.feedbackValid()) || props.feedbackValid }
        )
    ]
  }
})
</script>
