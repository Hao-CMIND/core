<script>
import { defineComponent, h } from 'vue'
import CFormControlValidation from './CFormControlValidation.vue'
import CFormLabel from './CFormLabel.vue'
import CFormFloating from './CFormFloating.vue'
import CFormText from './CFormText.vue'

export default defineComponent({
  name: 'CFormControlWrapper',
  inheritAttrs: false,
  props: {
    ...CFormControlValidation.props,
    floatingClassName: String,
    floatingLabel: String,
    id: {
      type: String
    },
    label: String,
    text: String
  },
  setup(props, { slots }) {
    const formControlValidation = () =>
      h(
        CFormControlValidation,
        {
          describedby: props.describedby,
          feedback: props.feedback,
          feedbackInvalid: props.feedbackInvalid,
          feedbackValid: props.feedbackValid,
          invalid: props.invalid,
          tooltipFeedback: props.tooltipFeedback,
          valid: props.valid
        },
        {
          ...(slots.feedback && { feedback: () => slots.feedback && slots.feedback() }),
          ...(slots.feedbackInvalid && { feedbackInvalid: () => slots.feedbackInvalid && slots.feedbackInvalid() }),
          // Quirk (kept from dist): the feedbackValid slot renders slots.feedbackInvalid
          ...(slots.feedbackValid && { feedbackValid: () => slots.feedbackInvalid && slots.feedbackInvalid() })
        }
      )

    return () =>
      props.floatingLabel
        ? h(CFormFloating, { class: props.floatingClassName }, () => [
            slots.default && slots.default(),
            h(CFormLabel, { for: props.id }, { default: () => (slots.label && slots.label()) || props.label || props.floatingLabel }),
            (props.text || slots.text) &&
              h(CFormText, { id: props.describedby }, { default: () => (slots.text && slots.text()) || props.text }),
            formControlValidation()
          ])
        : [
            (props.label || slots.label) &&
              h(CFormLabel, { for: props.id }, { default: () => (slots.label && slots.label()) || props.label }),
            slots.default && slots.default(),
            (props.text || slots.text) &&
              h(CFormText, { id: props.describedby }, { default: () => (slots.text && slots.text()) || props.text }),
            formControlValidation()
          ]
  }
})
</script>
