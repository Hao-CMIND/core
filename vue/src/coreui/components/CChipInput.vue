<script>
import {
  defineComponent,
  ref,
  computed,
  h,
  useId
} from 'vue'
import { isRTL } from '../utils/isRTL.js'
import { useChipGroup } from './CChip.vue'
import { buildChips } from '../utils/buildChips.js'

const getTextContent = e => {
  if (typeof e !== 'function') return
  let t = e(),
    n = Array.isArray(t) ? t[0] : t
  return typeof n === 'string'
    ? n
    : typeof n?.children === 'string'
      ? n.children
      : void 0
}

const extractChipsFromChildren = (e = []) => {
  let t = []
  for (let n of e) {
    if (Array.isArray(n.children)) {
      t.push(...extractChipsFromChildren(n.children))
      continue
    }
    let val = n.props?.value ?? getTextContent(n.children?.default)
    val && t.push(val)
  }
  return t
}

const uniqueTrimmed = e => [...new Set(e.map(item => item.trim()).filter(Boolean))]

const resolveChipClassName = (e, t) => {
  if (e) {
    if (typeof e === 'function') {
      let n = e(t)
      return typeof n === 'string' ? n : void 0
    }
    return e
  }
}

const CChipInput = defineComponent({
  name: 'CChipInput',
  props: {
    chipClassName: { type: [String, Function], default: void 0 },
    createOnBlur: { type: Boolean, default: true },
    defaultValue: { type: Array, default: () => [] },
    disabled: Boolean,
    filter: Boolean,
    id: String,
    label: [String, Object],
    maxChips: { type: Number, default: null },
    modelValue: { type: Array, default: void 0 },
    name: String,
    placeholder: { type: String, default: '' },
    readOnly: Boolean,
    removable: { type: Boolean, default: true },
    selectable: Boolean,
    selectionMode: { type: String, default: 'multiple' },
    separator: { type: String, default: ',' },
    size: { type: String, validator: e => ['sm', 'lg'].includes(e) }
  },
  emits: ['add', 'change', 'input', 'remove', 'select', 'update:modelValue'],
  setup(n, { attrs: c, emit: f, expose: p, slots: m }) {
    let hRef = ref(
        uniqueTrimmed(n.defaultValue.length > 0 ? n.defaultValue : extractChipsFromChildren(m.default?.()))
      ),
      inputVal = ref(''),
      inputRef = ref(),
      generatedId = useId(),
      chipsList = computed(() => (n.modelValue === void 0 ? uniqueTrimmed(hRef.value) : uniqueTrimmed(n.modelValue))),
      {
        rootRef: b,
        clearSelection: x,
        getFocusableChips: S,
        handleKeydown: C
      } = useChipGroup({
        config: computed(() => ({
          disabled: n.disabled,
          filter: n.filter,
          removable: !!(n.removable && !n.disabled && !n.readOnly),
          selectable: n.selectable
        })),
        selectionMode: () => n.selectionMode,
        selected: () => void 0,
        restoreFocusOnRemove: false,
        onSelectionChange: e => f('select', e),
        onRemove: e => handleRemoveChip(e)
      }),
      updateChips = e => {
        ;(n.modelValue === void 0 && (hRef.value = e),
          f('update:modelValue', e),
          f('change', e))
      },
      canAddMore = computed(() => n.maxChips === null || chipsList.value.length < n.maxChips),
      addChip = e => {
        if (n.disabled || n.readOnly) return false
        let t = String(e).trim()
        if (!t || chipsList.value.includes(t) || !canAddMore.value) return false
        let r = [...chipsList.value, t]
        return (updateChips(r), f('add', t), true)
      },
      handleRemoveChip = e =>
        n.disabled || n.readOnly || !chipsList.value.includes(e)
          ? false
          : (updateChips(chipsList.value.filter(t => t !== e)),
            f('remove', e),
            inputRef.value?.focus(),
            true),
      commitCurrentInput = () => {
        addChip(inputVal.value) && (inputVal.value = '')
      },
      focusLastChip = () => {
        let e = S()
        e[e.length - 1]?.focus()
      },
      handleInputKeydown = e => {
        switch (e.key) {
          case 'Enter':
            ;(e.preventDefault(), commitCurrentInput())
            break
          case 'Backspace':
          case 'Delete':
            inputVal.value === '' && (e.preventDefault(), focusLastChip())
            break
          case 'ArrowLeft':
          case 'ArrowRight': {
            let t = isRTL(b.value) ? 'ArrowRight' : 'ArrowLeft',
              target = e.currentTarget
            e.key === t &&
              target.selectionStart === 0 &&
              target.selectionEnd === 0 &&
              (e.preventDefault(), focusLastChip())
            break
          }
          case 'Escape':
            ;((inputVal.value = ''), e.currentTarget.blur())
            break
        }
      },
      handleInputChange = e => {
        if (!(n.disabled || n.readOnly)) {
          if (n.separator && e.includes(n.separator)) {
            let t = e.split(n.separator),
              r = uniqueTrimmed(t.slice(0, -1)).filter(item => !chipsList.value.includes(item)),
              limit = n.maxChips === null ? 1 / 0 : n.maxChips - chipsList.value.length,
              toAdd = r.slice(0, limit)
            if (toAdd.length > 0) {
              let updated = [...chipsList.value, ...toAdd]
              ;(toAdd.forEach(item => f('add', item)), updateChips(updated))
            }
            let o = t[t.length - 1] || ''
            ;((inputVal.value = o), f('input', o))
            return
          }
          ;((inputVal.value = e), f('input', e))
        }
      },
      handlePaste = e => {
        if (n.disabled || n.readOnly || !n.separator) return
        let t = e.clipboardData?.getData('text')
        if (!t?.includes(n.separator)) return
        e.preventDefault()
        let r = uniqueTrimmed(t.split(n.separator)).filter(item => !chipsList.value.includes(item)),
          limit = n.maxChips === null ? 1 / 0 : n.maxChips - chipsList.value.length,
          toAdd = r.slice(0, limit)
        if (toAdd.length > 0) {
          let updated = [...chipsList.value, ...toAdd]
          ;(toAdd.forEach(item => f('add', item)), updateChips(updated))
        }
        ;((inputVal.value = ''), f('input', ''))
      },
      handleBlur = e => {
        n.createOnBlur && (e.relatedTarget?.closest('.chip') || commitCurrentInput())
      },
      handleContainerKeydown = e => {
        if (e.target !== inputRef.value) {
          if (e.key === (isRTL(b.value) ? 'ArrowLeft' : 'ArrowRight')) {
            let t = S()
            if (t[t.length - 1]?.contains(e.target)) {
              ;(e.preventDefault(), inputRef.value?.focus())
              return
            }
          }
          C(e) || (e.key.length === 1 && inputRef.value?.focus())
        }
      },
      handleContainerClick = e => {
        e.target === b.value && inputRef.value?.focus()
      }
    return (
      p({ rootRef: b, inputRef }),
      () => {
        let inputSize = Math.max(n.placeholder.length, inputVal.value.length, 1),
          children = [
            n.label &&
              h('label', { class: 'chip-input-label', for: n.id }, n.label),
            ...buildChips(
              chipsList.value.map(e => ({
                value: e,
                label: e,
                ariaRemoveLabel: `Remove ${e}`,
                class: resolveChipClassName(n.chipClassName, e)
              }))
            ),
            h('input', {
              ref: inputRef,
              type: 'text',
              id: n.id,
              class: 'chip-input-field',
              disabled: n.disabled,
              readonly: !!(!n.disabled && n.readOnly),
              placeholder: n.placeholder,
              size: inputSize,
              value: inputVal.value,
              onBlur: handleBlur,
              onInput: e => handleInputChange(e.target.value),
              onKeydown: handleInputKeydown,
              onPaste: handlePaste,
              onFocus: x
            }),
            h('input', {
              type: 'hidden',
              name: n.name ?? generatedId,
              value: chipsList.value.join(',')
            })
          ].filter(Boolean)
        return h(
          'div',
          {
            ref: b,
            class: [
              'chip-input',
              { [`chip-input-${n.size}`]: n.size, disabled: n.disabled },
              c.class
            ],
            'aria-disabled': n.disabled ? true : void 0,
            'aria-readonly': n.readOnly ? true : void 0,
            onClick: handleContainerClick,
            onKeydown: handleContainerKeydown
          },
          children
        )
      }
    )
  }
})

export default CChipInput
</script>
