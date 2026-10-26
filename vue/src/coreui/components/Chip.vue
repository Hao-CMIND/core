<script>
import { defineComponent, h, inject, provide, computed, ref, nextTick } from 'vue'
import { colorValidator } from '../utils/props.js'
import { isRTL } from '../utils/isRTL.js'

const CHIP_SELECTOR = '.chip[tabindex="0"]:not(.disabled)'
const CHIP_SET_KEY = Symbol('CChipSet')

export const useChipGroup = n => {
  let {
      config: r,
      selectionMode: o = () => 'multiple',
      selected: s = () => void 0,
      defaultSelected: d = [],
      restoreFocusOnRemove: f = true,
      onSelectionChange: p,
      onRemove: m
    } = n,
    hRef = ref(),
    g = ref(d),
    _ = computed(() => {
      let e = s()
      return e === void 0 ? g.value : e
    }),
    v = () => [
      ...(hRef.value?.querySelectorAll('.chip[tabindex="0"]:not(.disabled)') ?? [])
    ],
    y = e => {
      ;(s() === void 0 && (g.value = e), p?.(e))
    },
    b = (e, t) => {
      if (t !== _.value.includes(e)) {
        if (t) {
          y(o() === 'single' ? [e] : [..._.value, e])
          return
        }
        y(_.value.filter(t => t !== e))
      }
    },
    x = () => {
      _.value.length > 0 && y([])
    },
    S = t => {
      if (f) {
        let n = v(),
          r = n.findIndex(e => e.dataset.chipValue === t),
          i = (n[r + 1] ?? n[r - 1] ?? null)?.dataset.chipValue ?? null
        i !== null &&
          nextTick(() => {
            hRef.value?.querySelector(`[data-chip-value="${i}"]`)?.focus()
          })
      }
      ;(y(_.value.filter(e => e !== t)), m?.(t))
    }
  return (
    provide(CHIP_SET_KEY, {
      config: r,
      isSelected: e => _.value.includes(e),
      toggleSelected: (e, t) => b(e, t),
      removeChip: e => S(e)
    }),
    {
      rootRef: hRef,
      selectedValues: _,
      clearSelection: x,
      getFocusableChips: v,
      handleKeydown: e => {
        let t = e.target.closest(CHIP_SELECTOR)
        if (!t) return false
        let n = v(),
          r = n.indexOf(t),
          i = isRTL(hRef.value)
        switch (e.key) {
          case 'ArrowLeft':
            return (e.preventDefault(), n[i ? r + 1 : r - 1]?.focus(), true)
          case 'ArrowRight':
            return (e.preventDefault(), n[i ? r - 1 : r + 1]?.focus(), true)
          case 'Home':
            return (e.preventDefault(), n[0]?.focus(), true)
          case 'End':
            return (e.preventDefault(), n[n.length - 1]?.focus(), true)
          default:
            return false
        }
      }
    }
  )
}

const CChip = defineComponent({
  name: 'CChip',
  props: {
    active: Boolean,
    ariaRemoveLabel: { type: String, default: 'Remove' },
    as: { type: String, default: 'span' },
    clickable: Boolean,
    color: colorValidator,
    disabled: { type: Boolean, default: void 0 },
    filter: { type: Boolean, default: void 0 },
    removable: { type: Boolean, default: void 0 },
    removeIcon: { type: [String, Object], default: void 0 },
    selectable: { type: Boolean, default: void 0 },
    selected: { type: Boolean, default: void 0 },
    selectedIcon: { type: [String, Object], default: void 0 },
    size: { type: String, validator: e => ['sm', 'lg'].includes(e) },
    value: { type: String, default: void 0 },
    variant: { type: String, validator: e => e === 'outline' }
  },
  emits: [
    'click',
    'deselect',
    'keydown',
    'remove',
    'select',
    'selected-change'
  ],
  setup(e, { attrs: n, emit: a, slots: s, expose: c }) {
    let l = ref(),
      d = ref(false),
      f = inject(CHIP_SET_KEY, null),
      p = k => f?.config.value[k],
      m = computed(() => !!(e.disabled ?? p('disabled'))),
      isFilter = computed(() => !!(e.filter ?? p('filter'))),
      g = computed(() => !!(e.removable ?? p('removable'))),
      _ = computed(() => !!((e.selectable ?? p('selectable')) || isFilter.value)),
      v = computed(() => e.removeIcon ?? p('removeIcon')),
      y = computed(() => e.selectedIcon ?? p('selectedIcon')),
      b = computed(() => e.ariaRemoveLabel),
      x = computed(() => f !== null && e.value !== void 0),
      S = computed(() =>
        x.value
          ? f.isSelected(e.value)
          : e.selected === void 0
            ? d.value
            : !!e.selected
      ),
      C = computed(() => !!(!m.value && (_.value || g.value))),
      w = (t, n2) => {
        !_.value ||
          m.value ||
          t === S.value ||
          (x.value
            ? f.toggleSelected(e.value, t, n2)
            : e.selected === void 0 && (d.value = t),
          a(t ? 'select' : 'deselect', n2),
          a('selected-change', t, n2))
      },
      T = evt => {
        w(!S.value, evt)
      },
      E = t => {
        ;(x.value && f.removeChip(e.value, t), a('remove', t))
      },
      D = evt => {
        ;(evt.stopPropagation(), E(evt))
      },
      O = evt => {
        m.value ||
          evt.target.closest('.chip-remove') ||
          (_.value && T(evt), a('click', evt))
      },
      k = evt => {
        if (m.value) {
          a('keydown', evt)
          return
        }
        switch (evt.key) {
          case 'Enter':
          case ' ':
          case 'Spacebar':
            _.value && (evt.preventDefault(), T(evt))
            break
          case 'Backspace':
          case 'Delete':
            g.value && (evt.preventDefault(), E(evt))
            break
        }
        a('keydown', evt)
      }
    return (
      c({ chipRef: l }),
      () => {
        let t =
            s.removeIcon?.() ||
            v.value ||
            h(
              'svg',
              {
                xmlns: 'http://www.w3.org/2000/svg',
                width: 16,
                height: 16,
                viewBox: '0 0 16 16',
                fill: 'none',
                stroke: 'currentColor',
                'stroke-width': 2,
                'stroke-linecap': 'round'
              },
              [
                h('line', { x1: 4, y1: 4, x2: 12, y2: 12 }),
                h('line', { x1: 12, y1: 4, x2: 4, y2: 12 })
              ]
            ),
          r =
            s.selectedIcon?.() ||
            y.value ||
            h(
              'svg',
              {
                xmlns: 'http://www.w3.org/2000/svg',
                width: 16,
                height: 16,
                viewBox: '0 0 512 512',
                fill: 'currentColor'
              },
              h('path', {
                d: 'M425.373 89.373 196 318.745 86.627 209.373l-45.254 45.254L196 409.255l274.627-274.628z'
              })
            ),
          i = [
            isFilter.value &&
              S.value &&
              h('span', { class: 'chip-check', 'aria-hidden': 'true' }, r),
            s.default && s.default(),
            g.value &&
              !m.value &&
              h(
                'button',
                {
                  type: 'button',
                  class: 'chip-remove',
                  'aria-label': b.value,
                  onClick: D,
                  tabindex: -1
                },
                t
              )
          ].filter(Boolean)
        return h(
          e.as,
          {
            ref: l,
            class: [
              'chip',
              {
                active: _.value ? S.value : e.active,
                disabled: m.value,
                [`chip-${e.color}`]: e.color,
                [`chip-${e.size}`]: e.size,
                'chip-clickable': e.clickable || _.value || n.onClick,
                'chip-outline': e.variant === 'outline'
              },
              n.class
            ],
            'data-chip-value': e.value,
            ...(m.value && { 'aria-disabled': true }),
            ...(_.value && { 'aria-selected': S.value }),
            ...(C.value && !n.tabindex && { tabindex: 0 }),
            onClick: O,
            onKeydown: k,
            ...(e.as === 'button' && { disabled: m.value })
          },
          i
        )
      }
    )
  }
})

export default CChip
</script>
