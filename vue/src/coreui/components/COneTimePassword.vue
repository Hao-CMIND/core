<script>
import {
  defineComponent,
  ref,
  computed,
  watch,
  nextTick,
  h
} from 'vue'
import CFormControlWrapper from './CFormControlWrapper.vue'
import COneTimePasswordInput from './COneTimePasswordInput.vue'
import { getNextActiveElement } from '../utils/getNextActiveElement.js'
import { isRTL } from '../utils/isRTL.js'

const isValidChar = (e, t) => (t === 'number' ? /^\d$/.test(e) : /^.$/u.test(e))
const sanitizeValue = (e, t) => (t === 'number' ? e.replaceAll(/\D/g, '') : e)

export default defineComponent({
  name: 'COneTimePassword',
  inheritAttrs: false,
  props: {
    ariaLabel: {
      type: Function,
      default: (e, t) => `Digit ${e + 1} of ${t}`
    },
    autoSubmit: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    defaultValue: [String, Number],
    feedback: String,
    feedbackInvalid: String,
    feedbackValid: String,
    floatingClassName: String,
    floatingLabel: String,
    id: String,
    invalid: Boolean,
    label: String,
    linear: { type: Boolean, default: true },
    masked: { type: Boolean, default: false },
    modelValue: [String, Number],
    name: String,
    placeholder: String,
    readonly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    size: { type: String, validator: e => ['sm', 'lg'].includes(e) },
    text: String,
    tooltipFeedback: Boolean,
    type: {
      type: String,
      default: 'number',
      validator: e => ['number', 'text'].includes(e)
    },
    valid: Boolean,
    value: [String, Number]
  },
  emits: ['update:modelValue', 'change', 'complete'],
  setup(r, { attrs: f, slots: p, emit: m }) {
    let inputRefs = ref([]),
      hiddenInputRef = ref(null),
      values = ref([]),
      count = computed(() => inputRefs.value.filter(e => e !== null).length)

    watch(
      () => r.modelValue ?? r.value,
      e => {
        if (e !== void 0) {
          let t = String(e)
          values.value = Array.from({ length: count.value }, (_, n) => t[n] || '')
        }
      },
      { immediate: true }
    )

    watch(
      count,
      () => {
        let e = String(r.modelValue ?? r.value ?? r.defaultValue ?? '')
        values.value = Array.from({ length: count.value }, (_, n) => e[n] || '')
      },
      { immediate: true }
    )

    let emitChanges = e => {
      let n = e.join('')
      hiddenInputRef.value && (hiddenInputRef.value.value = n)
      m('update:modelValue', n)
      m('change', n)
      if (n.length === count.value) {
        m('complete', n)
        if (r.autoSubmit) {
          nextTick(() => {
            let form = hiddenInputRef.value?.closest('form')
            form && typeof form.requestSubmit === 'function' && form.requestSubmit()
          })
        }
      }
    }

    let insertAt = (e, t) => {
      let n = [...values.value],
        start = t.length >= count.value ? 0 : e
      for (let i = 0; i < t.length && start + i < count.value; i++) {
        n[start + i] = t[i]
      }
      values.value = n
      emitChanges(n)
      let nextIndex = start + t.length
      ;(nextIndex < count.value ? inputRefs.value[nextIndex] : inputRefs.value[inputRefs.value.length - 1])?.focus()
    }

    let handleInput = (e, t) => {
      let target = t.target,
        val = target.value
      if (val.length > 1) {
        let sanitized = sanitizeValue(val, r.type)
        target.value = values.value[e] || ''
        sanitized && insertAt(e, sanitized)
        return
      }
      if (val.length === 1 && !isValidChar(val, r.type)) return
      let updated = [...values.value]
      updated[e] = val.length === 1 ? val : ''
      values.value = updated
      emitChanges(updated)
      val.length === 1 && getNextActiveElement(inputRefs.value.filter(Boolean), target, true, false)?.focus()
    }

    let handleFocus = e => {
      let target = e.target
      if (target.value) {
        setTimeout(() => {
          target.select()
        }, 0)
        return
      }
      if (r.linear) {
        let firstEmpty = inputRefs.value.find(item => !item?.value)
        firstEmpty && firstEmpty !== target && firstEmpty.focus()
      }
    }

    let handleKeydown = e => {
      let { key: t, target: target } = e
      if (t === 'Backspace' && target.value === '') {
        let updated = [...values.value],
          prev = getNextActiveElement(inputRefs.value.filter(Boolean), target, false, false)
        if (prev) {
          let idx = inputRefs.value.indexOf(prev)
          if (idx !== -1) {
            updated[idx] = ''
            values.value = updated
            emitChanges(updated)
            prev.focus()
          }
        }
        return
      }
      if (t === 'ArrowRight') {
        if (r.linear && target.value === '') return
        let shouldGetNext = !isRTL(target)
        getNextActiveElement(inputRefs.value.filter(Boolean), target, shouldGetNext, false)?.focus()
        return
      }
      if (t === 'ArrowLeft') {
        let shouldGetNext = isRTL(target)
        getNextActiveElement(inputRefs.value.filter(Boolean), target, shouldGetNext, false)?.focus()
      }
    }

    let handlePaste = (e, t) => {
      t.preventDefault()
      let text = sanitizeValue(t.clipboardData?.getData('text') || '', r.type)
      text && insertAt(e, text)
    }

    return () => {
      if (!p.default) return null
      let slotNodes = p.default(),
        counter = 0,
        otpInputCount = slotNodes.filter(node => node.type?.name === 'COneTimePasswordInput').length,
        renderedChildren = slotNodes?.map(node => {
          if (node.type && node.type.name === 'COneTimePasswordInput') {
            let index = counter++
            return h(COneTimePasswordInput, {
              ...node.props,
              key: `otp-input-${index}`,
              type: r.masked ? 'password' : 'text',
              class: [
                { 'is-invalid': r.invalid, 'is-valid': r.valid },
                node.props?.class
              ],
              id: node.props?.id || (r.id ? `${r.id}-${index}` : void 0),
              name: node.props?.name || (r.name ? `${r.name}-${index}` : void 0),
              placeholder:
                node.props?.placeholder ||
                (r.placeholder && r.placeholder.length > 1
                  ? r.placeholder[index]
                  : r.placeholder),
              value: values.value[index] || '',
              tabindex: index === 0 || values.value[index - 1] ? 0 : -1,
              disabled: r.disabled || node.props?.disabled,
              readonly: r.readonly || node.props?.readonly,
              required: r.required || node.props?.required,
              'aria-label':
                node.props?.['aria-label'] || r.ariaLabel(index, count.value),
              inputmode: r.type === 'number' ? 'numeric' : 'text',
              pattern: r.type === 'number' ? '[0-9]*' : '.*',
              autocomplete:
                node.props?.autocomplete ?? (index === 0 ? 'one-time-code' : 'off'),
              maxlength:
                node.props?.maxlength ?? (index === 0 && !values.value[0] ? otpInputCount : 1),
              enterkeyhint:
                node.props?.enterkeyhint ?? (index === otpInputCount - 1 ? 'done' : 'next'),
              onInput: evt => {
                handleInput(index, evt)
              },
              onFocus: handleFocus,
              onKeydown: evt => {
                handleKeydown(evt)
              },
              onPaste: evt => {
                handlePaste(index, evt)
              },
              ref: el => {
                if (el) {
                  let elem = el.$el ?? el
                  inputRefs.value[index] = elem && elem.tagName === 'INPUT' ? elem : el
                } else inputRefs.value[index] = null
              }
            })
          }
          return node
        })

      return h(
        CFormControlWrapper,
        {
          ...(typeof f['aria-describedby'] === 'string' && {
            describedby: f['aria-describedby']
          }),
          feedback: r.feedback,
          feedbackInvalid: r.feedbackInvalid,
          feedbackValid: r.feedbackValid,
          floatingClassName: r.floatingClassName,
          floatingLabel: r.floatingLabel,
          id: r.id,
          invalid: r.invalid,
          label: r.label,
          text: r.text,
          tooltipFeedback: r.tooltipFeedback,
          valid: r.valid
        },
        {
          default: () => [
            h(
              'div',
              {
                class: [
                  'form-otp',
                  { [`form-otp-${r.size}`]: r.size },
                  f.class
                ],
                role: 'group',
                ...f
              },
              [
                ...renderedChildren,
                h('input', {
                  type: 'hidden',
                  id: r.id,
                  name: r.name,
                  value: values.value.join(''),
                  disabled: r.disabled,
                  ref: hiddenInputRef
                })
              ]
            )
          ]
        }
      )
    }
  }
})
</script>
