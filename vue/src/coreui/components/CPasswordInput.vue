<script>
import {
  defineComponent,
  toRefs,
  ref,
  computed,
  watch,
  h
} from 'vue'
import CFormControlWrapper from './CFormControlWrapper.vue'

export default defineComponent({
  name: 'CPasswordInput',
  inheritAttrs: false,
  props: {
    ariaLabelToggler: { type: String, default: 'Toggle password visibility' },
    delay: { type: [Boolean, Number], default: false },
    disabled: Boolean,
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    floatingClassName: String,
    floatingLabel: String,
    id: String,
    invalid: Boolean,
    label: String,
    modelValue: String,
    readOnly: Boolean,
    showPassword: Boolean,
    size: { type: String, default: void 0 },
    text: String,
    tooltipFeedback: Boolean,
    valid: Boolean,
    value: String
  },
  emits: ['update:modelValue', 'change'],
  setup(r, { emit: s, attrs: c }) {
    let { delay: l, showPassword: u, size: d, invalid: f, valid: p } = toRefs(r),
      m = ref(r.modelValue ?? r.value ?? ''),
      hVal = ref(u.value ?? false),
      g = computed(() => (hVal.value ? 'text' : 'password'))
    watch(
      () => r.modelValue ?? r.value,
      e => {
        e !== m.value && (m.value = e)
      }
    )
    let timer
    watch(m, e => {
      l.value
        ? (clearTimeout(timer),
          (timer = setTimeout(
            () => {
              ;(s('update:modelValue', e), s('change', e))
            },
            typeof l.value === 'number' ? l.value : 500
          )))
        : (s('update:modelValue', e), s('change', e))
    })
    let v = () => {
      hVal.value = !hVal.value
    }
    return () =>
      h(
        CFormControlWrapper,
        {
          describedby: c['aria-describedby'],
          feedback: r.feedback,
          feedbackInvalid: r.feedbackInvalid,
          feedbackValid: r.feedbackValid,
          floatingClassName: r.floatingLabel
            ? ['form-password', r.floatingClassName].join(' ')
            : r.floatingClassName,
          floatingLabel: r.floatingLabel,
          id: r.id,
          invalid: r.invalid,
          label: r.label,
          text: r.text,
          tooltipFeedback: r.tooltipFeedback,
          valid: r.valid
        },
        {
          default: () => {
            let e = [
              h('input', {
                ...c,
                id: r.id,
                type: g.value,
                class: [
                  'form-control',
                  {
                    [`form-control-${d.value}`]: d.value,
                    'is-invalid': f.value,
                    'is-valid': p.value
                  },
                  c.class
                ],
                value: m.value,
                onInput: evt => {
                  m.value = evt.target.value
                },
                disabled: r.disabled,
                readOnly: r.readOnly
              }),
              h(
                'button',
                {
                  type: 'button',
                  class: 'form-password-action',
                  'data-toggle': 'password',
                  'aria-label': r.ariaLabelToggler,
                  'aria-pressed': hVal.value ? 'true' : 'false',
                  onClick: v
                },
                [h('span', { class: 'form-password-action-icon' })]
              )
            ]
            return r.floatingLabel ? e : h('div', { class: 'form-password' }, e)
          }
        }
      )
  }
})
</script>
