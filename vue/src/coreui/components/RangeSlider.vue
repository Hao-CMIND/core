<script>
import {
  defineComponent,
  ref,
  watch,
  onMounted,
  h
} from 'vue'
import { isRTL } from '../utils/isRTL.js'

var o = (e, t, n, r, i, a, o2) => g(n + f(e, t, a, o2) * (r - n), i),
  s = (e, t, n, r, i, a, o2) => {
    let s2 = t.getBoundingClientRect(),
      u2 = a ? c(e.clientY, s2) : l(e.clientX, s2, o2)
    return typeof u2 === 'string' ? (u2 === 'max' ? r : n) : g(n + u2 * (r - n), i)
  },
  c = (e, t) =>
    e < t.top
      ? 'max'
      : e > t.bottom
        ? 'min'
        : Math.min(Math.max((t.bottom - e) / t.height, 0), 1),
  l = (e, t, n) => {
    if (e < t.left) return n ? 'max' : 'min'
    if (e > t.right) return n ? 'min' : 'max'
    let r = n ? t.right - e : e - t.left
    return Math.min(Math.max(r / t.width, 0), 1)
  },
  u = (e, t, n, r, i) =>
    typeof r === 'object' && 'value' in r
      ? `${((r.value - e) / (t - e)) * 100}%`
      : `${(i / (n.length - 1)) * 100}%`,
  d = (e, t, n, r, i, a) => {
    let o2 = (n - e) / (t - e),
      s2 =
        o2 > 0.5
          ? `-${(o2 - 0.5) * r.value}${r.unit}`
          : `${(0.5 - o2) * r.value}${r.unit}`
    return i
      ? { bottom: `${o2 * 100}%`, marginBottom: s2 }
      : a
        ? { right: `${o2 * 100}%`, marginRight: s2 }
        : { left: `${o2 * 100}%`, marginLeft: s2 }
  },
  f = (e, t, n, r) => {
    let { offsetX: i, offsetY: a } = e,
      { offsetWidth: o2, offsetHeight: s2 } = t
    return n ? 1 - a / s2 : r ? 1 - i / o2 : i / o2
  },
  p = (e, t, n, r, i) =>
    typeof r === 'object' && 'value' in r
      ? r.value
      : e + (i / (n.length - 1)) * (t - e),
  m = (e, t) => {
    let n = t.length
    if (e < t[0]) return 0
    if (e > t[n - 1]) return n - 1
    let r = t.map(val => Math.abs(val - e)),
      i = Math.min(...r),
      a = r.indexOf(i)
    return e < t[a] ? a : r.lastIndexOf(i)
  },
  getThumbSize = (e, t) => {
    let n = globalThis
      .getComputedStyle(e, null)
      .getPropertyValue(
        t ? '--cui-range-slider-thumb-height' : '--cui-range-slider-thumb-width'
      )
      .match(/^(\d+\.?\d*)([%a-z]*)$/i)
    return n ? { value: Number.parseFloat(n[1]), unit: n[2] || null } : null
  },
  g = (e, t) => {
    let n = t === 0 ? 1 : t
    return Math.round(e / n) * n
  },
  trackGradient = (e, t, n, r, i) => {
    let a = Math.min(...n),
      o2 = Math.max(...n),
      s2 = ((a - e) / (t - e)) * 100,
      c2 = ((o2 - e) / (t - e)) * 100,
      l2 = r ? 'to top' : i ? 'to left' : 'to right'
    return {
      backgroundImage:
        n.length === 1
          ? `linear-gradient(
    ${l2},
    var(--cui-range-slider-track-in-range-bg) 0%,
    var(--cui-range-slider-track-in-range-bg) ${c2}%,
    transparent ${c2}%,
    transparent 100%
  )`
          : `linear-gradient(
    ${l2},
    transparent 0%,
    transparent ${s2}%,
    var(--cui-range-slider-track-in-range-bg) ${s2}%,
    var(--cui-range-slider-track-in-range-bg) ${c2}%,
    transparent ${c2}%,
    transparent 100%
  )`
    }
  },
  v = (e, t, n, r) => {
    let i = [...t]
    return ((i[r] = y(e, t, n, r)), i)
  },
  y = (e, t, n, r) => {
    if (t.length === 1) return e
    let i = r > 0 ? t[r - 1] : void 0,
      a = r < t.length - 1 ? t[r + 1] : void 0
    if (r === 0 && a !== void 0) return Math.min(e, a - n)
    if (r === t.length - 1 && i !== void 0) return Math.max(e, i + n)
    if (i !== void 0 && a !== void 0) {
      let t2 = i + n,
        r2 = a - n
      return Math.min(Math.max(e, t2), r2)
    }
    return e
  }

export default defineComponent({
  name: 'CRangeSlider',
  props: {
    ariaLabels: { type: Array, default: void 0 },
    clickableLabels: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
    distance: { type: Number, default: 0 },
    labels: { type: Array, default: () => [] },
    max: { type: Number, default: 100 },
    min: { type: Number, default: 0 },
    modelValue: [Number, Array],
    name: { type: [String, Array], default: '' },
    step: { type: Number, default: 1 },
    tooltips: { type: Boolean, default: true },
    tooltipsFormat: { type: Function, default: null },
    track: {
      type: [Boolean, String],
      default: 'fill',
      validator: e => typeof e === 'boolean' || e === 'fill'
    },
    value: { type: [Number, Array], default: () => [0] },
    vertical: { type: Boolean, default: false }
  },
  emits: ['change', 'update:modelValue'],
  setup(r, { emit: c2 }) {
    let rootRef = ref(null),
      inputsRef = ref([]),
      labelsContainerRef = ref(null),
      labelsRef = ref([]),
      trackRef = ref(null),
      currentValue = ref(
        r.modelValue
          ? Array.isArray(r.modelValue)
            ? r.modelValue
            : [r.modelValue]
          : Array.isArray(r.value)
            ? r.value
            : [r.value]
      ),
      isDragging = ref(false),
      isRTLMode = ref(false),
      dragIndex = ref(0),
      thumbSize = ref()

    watch(
      () => r.value,
      e => {
        currentValue.value = Array.isArray(e) ? e : [e]
      }
    )
    watch(
      () => r.modelValue,
      e => {
        e !== void 0 && (currentValue.value = Array.isArray(e) ? e : [e])
      }
    )
    onMounted(() => {
      let e = Math.max(
        ...labelsRef.value.map(el => (r.vertical ? el.offsetWidth : el.offsetHeight))
      )
      labelsContainerRef.value &&
        (labelsContainerRef.value.style[r.vertical ? 'width' : 'height'] = `${e}px`)
      rootRef.value &&
        ((isRTLMode.value = isRTL(rootRef.value)), (thumbSize.value = getThumbSize(rootRef.value, r.vertical)))
    })
    watch(isDragging, e => {
      e
        ? (globalThis.addEventListener('mousemove', onMouseMove),
          globalThis.addEventListener('mouseup', onMouseUp))
        : (globalThis.removeEventListener('mousemove', onMouseMove),
          globalThis.removeEventListener('mouseup', onMouseUp))
    })

    let updateAtValue = e => {
      let t = m(e, currentValue.value),
        n = [...currentValue.value]
      ;(n[t] = y(e, currentValue.value, r.distance, t)),
        setTimeout(() => {
          inputsRef.value[t] && inputsRef.value[t].focus()
        }, 0),
        (currentValue.value = n),
        c2('change', n),
        c2('update:modelValue', n)
    }

    let onInput = (e, t) => {
      if (r.disabled) return
      let n = e.target,
        i = v(Number(n.value), currentValue.value, r.distance, t)
      ;(currentValue.value = i), c2('change', i), c2('update:modelValue', i)
    }

    let onTrackMouseDown = e => {
      if (!trackRef.value || e.button !== 0 || r.disabled) return
      let t = e.target
      if (!(t instanceof HTMLInputElement) && t !== trackRef.value) return
      let n = o(e, trackRef.value, r.min, r.max, r.step, r.vertical, isRTLMode.value),
        i = m(n, currentValue.value)
      ;(isDragging.value = true), (dragIndex.value = i), updateAtValue(n)
    }

    let onLabelMouseDown = (e, t) => {
      !r.clickableLabels || r.disabled || e.button !== 0 || updateAtValue(t)
    }

    let onMouseMove = e => {
      if (!isDragging.value || !trackRef.value || r.disabled) return
      let t = v(
        s(e, trackRef.value, r.min, r.max, r.step, r.vertical, isRTLMode.value),
        currentValue.value,
        r.distance,
        dragIndex.value
      )
      ;(currentValue.value = t), c2('change', t), c2('update:modelValue', t)
    }

    let onMouseUp = () => {
      isDragging.value = false
    }

    return () =>
      h(
        'div',
        {
          class: [
            'range-slider',
            { 'range-slider-vertical': r.vertical, disabled: r.disabled }
          ],
          ref: rootRef
        },
        [
          h(
            'div',
            { class: 'range-slider-inputs-container', onMousedown: onTrackMouseDown },
            [
              currentValue.value.map((e, t) => {
                let n = r.tooltipsFormat ? r.tooltipsFormat(e) : void 0,
                  formattedTooltip =
                    typeof n === 'string' || typeof n === 'number'
                      ? String(n)
                      : void 0,
                  ariaLabelText =
                    r.ariaLabels?.[t] ??
                    (currentValue.value.length === 2
                      ? t === 0
                        ? 'Minimum value'
                        : 'Maximum value'
                      : `Value ${t + 1}`)
                return [
                  h('input', {
                    class: 'range-slider-input',
                    type: 'range',
                    min: r.min,
                    max: r.max,
                    step: r.step,
                    value: e,
                    name: Array.isArray(r.name)
                      ? r.name[t]
                      : r.name
                        ? `${r.name}-${t}`
                        : void 0,
                    role: 'slider',
                    'aria-valuemin': r.min,
                    'aria-valuemax': r.max,
                    'aria-valuenow': e,
                    'aria-valuetext': formattedTooltip,
                    'aria-orientation': r.vertical
                      ? 'vertical'
                      : 'horizontal',
                    ...(currentValue.value.length > 1 && { 'aria-label': ariaLabelText }),
                    disabled: r.disabled,
                    onInput: evt => onInput(evt, t),
                    ref: el => {
                      inputsRef.value[t] = el
                    }
                  }),
                  r.tooltips &&
                    h(
                      'div',
                      {
                        class: 'range-slider-tooltip',
                        ...(thumbSize.value && {
                          style: d(
                            r.min,
                            r.max,
                            e,
                            thumbSize.value,
                            r.vertical,
                            isRTLMode.value
                          )
                        })
                      },
                      [
                        h('div', { class: 'range-slider-tooltip-inner' }, [
                          n ?? e
                        ]),
                        h('div', { class: 'range-slider-tooltip-arrow' })
                      ]
                    )
                ]
              }),
              h('div', {
                class: 'range-slider-track',
                ...(r.track && {
                  style: trackGradient(r.min, r.max, currentValue.value, r.vertical, isRTLMode.value)
                }),
                ref: trackRef
              })
            ]
          ),
          Array.isArray(r.labels) &&
            r.labels.length > 0 &&
            h(
              'div',
              { class: 'range-slider-labels-container', ref: labelsContainerRef },
              r.labels.map((e, t) => {
                let n = u(r.min, r.max, r.labels, e, t),
                  a = p(r.min, r.max, r.labels, e, t),
                  styleObj = {
                    ...(r.vertical
                      ? { bottom: n }
                      : isRTLMode.value
                        ? { right: n }
                        : { left: n }),
                    ...(typeof e === 'object' && 'style' in e ? e.style : {})
                  }
                return h(
                  'div',
                  {
                    class: [
                      'range-slider-label',
                      { clickable: r.clickableLabels },
                      typeof e === 'object' && 'className' in e
                        ? e.className
                        : ''
                    ],
                    style: styleObj,
                    onMousedown: evt => onLabelMouseDown(evt, a),
                    key: t,
                    ref: el => {
                      labelsRef.value[t] = el
                    }
                  },
                  typeof e === 'object' && 'label' in e ? e.label : e
                )
              })
            )
        ]
      )
  }
})
</script>
