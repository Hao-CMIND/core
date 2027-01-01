<script>
import {
  defineComponent,
  ref,
  watch,
  useId,
  withDirectives,
  h
} from 'vue'
import { vCTooltip } from '../directives/vcTooltip.js'

export default defineComponent({
  name: 'CRating',
  props: {
    allowClear: Boolean,
    ariaLabel: { type: Function, default: (e, t) => `${e} of ${t}` },
    disabled: Boolean,
    highlightOnlySelected: Boolean,
    itemCount: { type: Number, default: 5 },
    modelValue: Number,
    name: String,
    precision: { type: Number, default: 1 },
    readOnly: Boolean,
    size: { type: String, validator: e => ['sm', 'lg', 'custom'].includes(e) },
    tooltips: { type: [Boolean, Array] },
    value: Number
  },
  emits: ['change', 'hover', 'update:modelValue'],
  setup(i, { slots: s, emit: c }) {
    let isClearing = ref(false),
      currentValue = ref((i.modelValue || i.value) ?? null),
      hoverValue = ref(null),
      lastHover = ref(null),
      generatedName = i.name || `name-${useId()}`,
      generatedIdPrefix = `id-${useId()}`

    watch(
      () => i.value,
      () => {
        i.value !== void 0 && (currentValue.value = i.value)
      }
    )
    watch(
      () => i.modelValue,
      () => {
        i.modelValue !== void 0 && (currentValue.value = i.modelValue)
      }
    )

    let handleHover = e => {
      i.disabled ||
        i.readOnly ||
        (c('hover', e), (hoverValue.value = e), (lastHover.value = e))
    }
    let handleMouseLeave = () => {
      i.disabled || i.readOnly || (c('hover', null), (hoverValue.value = null))
    }
    let handleChange = e => {
      if (!(i.disabled || i.readOnly)) {
        if (isClearing.value) {
          isClearing.value = false
          return
        }
        ;(currentValue.value = e), c('change', e), c('update:modelValue', e)
      }
    }
    let handleClick = e => {
      i.disabled ||
        i.readOnly ||
        (i.allowClear &&
          e === currentValue.value &&
          ((isClearing.value = true),
          (currentValue.value = null),
          (hoverValue.value = null),
          c('change', null),
          c('update:modelValue', null)))
    }

    return () =>
      h(
        'div',
        {
          class: [
            'rating',
            {
              [`rating-${i.size}`]: i.size,
              disabled: i.disabled,
              readonly: i.readOnly
            }
          ],
          role: 'radiogroup'
        },
        [
          Array.from({ length: i.itemCount }, (_, n) => {
            let r = 1 / i.precision
            return withDirectives(
              h('div', { class: 'rating-item' }, [
                Array.from({ length: r }, (__, t) => {
                  let isPartial = t + 1 < r,
                    itemValue = r === 1 ? n + 1 : n + (t + 1) * (1 * i.precision),
                    inputId = `${generatedIdPrefix}${itemValue}`,
                    isChecked = () => itemValue === currentValue.value
                  return [
                    h(
                      'label',
                      {
                        class: [
                          'rating-item-label',
                          {
                            active: !!(
                              (i.highlightOnlySelected
                                ? hoverValue.value === itemValue
                                : hoverValue.value && hoverValue.value >= itemValue) ||
                              (hoverValue.value === null &&
                                (i.highlightOnlySelected
                                  ? isChecked()
                                  : currentValue.value && currentValue.value >= itemValue))
                            )
                          }
                        ],
                        for: inputId,
                        onClick: () => handleClick(itemValue),
                        onMouseenter: () => handleHover(itemValue),
                        onMouseleave: () => handleMouseLeave(),
                        ...(isPartial && {
                          style: {
                            zIndex: 1 / i.precision - t,
                            position: 'absolute',
                            width: `${i.precision * (t + 1) * 100}%`,
                            overflow: 'hidden',
                            opacity: 0
                          }
                        })
                      },
                      {
                        default: () => [
                          s.icon
                            ? h(
                                'div',
                                { class: 'rating-item-custom-icon' },
                                s.icon({ value: n + 1 })
                              )
                            : h('div', { class: 'rating-item-icon' }),
                          s.activeIcon &&
                            h(
                              'div',
                              { class: 'rating-item-custom-icon-active' },
                              s.activeIcon({ value: n + 1 })
                            )
                        ]
                      }
                    ),
                    h('input', {
                      'aria-label': i.ariaLabel(itemValue, i.itemCount),
                      checked: isChecked(),
                      class: 'rating-item-input',
                      disabled: i.disabled || i.readOnly,
                      id: inputId,
                      name: generatedName,
                      onBlur: () => handleMouseLeave(),
                      onChange: () => handleChange(itemValue),
                      onFocus: () => handleHover(itemValue),
                      type: 'radio',
                      value: itemValue
                    })
                  ]
                })
              ]),
              i.tooltips
                ? [
                    [
                      vCTooltip,
                      {
                        content: Array.isArray(i.tooltips)
                          ? i.tooltips[n]
                          : n + 1,
                        placement: 'top'
                      }
                    ]
                  ]
                : []
            )
          })
        ]
      )
  }
})
</script>
