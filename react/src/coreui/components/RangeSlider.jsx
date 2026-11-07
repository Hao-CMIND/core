import { Fragment, useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { isRTL } from '../utils/isRTL.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

const roundToStep = (val, step) => {
  const s = step === 0 ? 1 : step
  return Math.round(val / s) * s
}

const getDragRatioVertical = (clientY, rect) =>
  clientY < rect.top
    ? 'max'
    : clientY > rect.bottom
      ? 'min'
      : Math.min(Math.max((rect.bottom - clientY) / rect.height, 0), 1)

const getDragRatioHorizontal = (clientX, rect, rtl) => {
  if (clientX < rect.left) return rtl ? 'max' : 'min'
  if (clientX > rect.right) return rtl ? 'min' : 'max'
  const offset = rtl ? rect.right - clientX : clientX - rect.left
  return Math.min(Math.max(offset / rect.width, 0), 1)
}

const getRatioFromNativeOffset = (event, target, vertical, rtl) => {
  const { offsetX, offsetY } = event.nativeEvent
  const { offsetWidth, offsetHeight } = target
  return vertical
    ? 1 - offsetY / offsetHeight
    : rtl
      ? 1 - offsetX / offsetWidth
      : offsetX / offsetWidth
}

const calculateValueFromMouseClick = (
  event,
  target,
  min,
  max,
  step,
  vertical,
  rtl
) =>
  roundToStep(
    min +
      getRatioFromNativeOffset(event, target, vertical, rtl) * (max - min),
    step
  )

const calculateValueFromDrag = (
  event,
  target,
  min,
  max,
  step,
  vertical,
  rtl
) => {
  const rect = target.getBoundingClientRect()
  const ratio = vertical
    ? getDragRatioVertical(event.clientY, rect)
    : getDragRatioHorizontal(event.clientX, rect, rtl)

  return typeof ratio === 'string'
    ? ratio === 'max'
      ? max
      : min
    : roundToStep(min + ratio * (max - min), step)
}

const getLabelPercentage = (min, max, labels, label, index) =>
  typeof label === 'object' && 'value' in label
    ? `${((label.value - min) / (max - min)) * 100}%`
    : `${(index / (labels.length - 1)) * 100}%`

const getTooltipStyle = (min, max, val, thumbDim, vertical, rtl) => {
  const ratio = (val - min) / (max - min)
  const offset =
    ratio > 0.5
      ? `-${(ratio - 0.5) * thumbDim.value}${thumbDim.unit}`
      : `${(0.5 - ratio) * thumbDim.value}${thumbDim.unit}`

  return vertical
    ? { bottom: `${ratio * 100}%`, marginBottom: offset }
    : rtl
      ? { right: `${ratio * 100}%`, marginRight: offset }
      : { left: `${ratio * 100}%`, marginLeft: offset }
}

const getLabelValue = (min, max, labels, label, index) =>
  typeof label === 'object' && 'value' in label
    ? label.value
    : min + (index / (labels.length - 1)) * (max - min)

const findClosestIndex = (val, values) => {
  const len = values.length
  if (val < values[0]) return 0
  if (val > values[len - 1]) return len - 1
  const diffs = values.map((v) => Math.abs(v - val))
  const minDiff = Math.min(...diffs)
  const firstIdx = diffs.indexOf(minDiff)
  return val < values[firstIdx] ? firstIdx : diffs.lastIndexOf(minDiff)
}

const getThumbDimensions = (el, vertical) => {
  const prop = vertical
    ? '--range-slider-thumb-height'
    : '--range-slider-thumb-width'
  const match = globalThis
    .getComputedStyle(el, null)
    .getPropertyValue(prop)
    .match(/^(\d+\.?\d*)([%a-z]*)$/i)
  return match
    ? { value: Number.parseFloat(match[1]), unit: match[2] || null }
    : null
}

const getTrackGradient = (min, max, values, vertical, rtl) => {
  const minVal = Math.min(...values)
  const maxVal = Math.max(...values)
  const startPct = ((minVal - min) / (max - min)) * 100
  const endPct = ((maxVal - min) / (max - min)) * 100
  const dir = vertical ? 'to top' : rtl ? 'to left' : 'to right'

  return {
    backgroundImage:
      values.length === 1
        ? `linear-gradient(
    ${dir},
    var(--range-slider-track-in-range-bg) 0%,
    var(--range-slider-track-in-range-bg) ${endPct}%,
    transparent ${endPct}%,
    transparent 100%
  )`
        : `linear-gradient(
    ${dir},
    transparent 0%,
    transparent ${startPct}%,
    var(--range-slider-track-in-range-bg) ${startPct}%,
    var(--range-slider-track-in-range-bg) ${endPct}%,
    transparent ${endPct}%,
    transparent 100%
  )`,
  }
}

const clampValue = (val, values, distance, index) => {
  if (values.length === 1) return val
  const prev = index > 0 ? values[index - 1] : undefined
  const next = index < values.length - 1 ? values[index + 1] : undefined

  if (index === 0 && next !== undefined) return Math.min(val, next - distance)
  if (index === values.length - 1 && prev !== undefined)
    return Math.max(val, prev + distance)
  if (prev !== undefined && next !== undefined) {
    const minBound = prev + distance
    const maxBound = next - distance
    return Math.min(Math.max(val, minBound), maxBound)
  }
  return val
}

const updateValues = (val, values, distance, index) => {
  const next = [...values]
  next[index] = clampValue(val, values, distance, index)
  return next
}

const DEFAULT_VALUE = [0]

/**
 * CRangeSlider component.
 * Source: vanilla/react_dist/components/CRangeSlider.CGOt8GM8.js
 */
export const CRangeSlider = ({
  ariaLabels,
  className,
  clickableLabels = true,
  disabled = false,
  distance = 0,
  labels,
  min = 0,
  max = 100,
  name,
  step = 1,
  value = DEFAULT_VALUE,
  onChange,
  tooltips = true,
  tooltipsFormat,
  track = 'fill',
  vertical = false,
  ref,
  ...rest
}) => {
  const rootRef = useRef(null)
  const forkedRef = useForkedRef(ref, rootRef)
  const inputRefs = useRef([])
  const labelsContainerRef = useRef(null)
  const labelRefs = useRef([])
  const trackRef = useRef(null)

  const [currentValues, setCurrentValues] = useState(
    Array.isArray(value) ? value : [value]
  )
  const [isDragging, setIsDragging] = useState(false)
  const [rtl, setRtl] = useState(false)
  const [activeThumbIndex, setActiveThumbIndex] = useState(0)
  const [thumbDimensions, setThumbDimensions] = useState()

  useEffect(() => {
    setCurrentValues(Array.isArray(value) ? value : [value])
  }, [value])

  useEffect(() => {
    if (rootRef.current) {
      setRtl(isRTL(rootRef.current))
      setThumbDimensions(getThumbDimensions(rootRef.current, vertical))
    }
  }, [rootRef])

  useEffect(() => {
    const maxDim = Math.max(
      ...labelRefs.current.map((el) => (vertical ? el.offsetWidth : el.offsetHeight))
    )
    if (labelsContainerRef.current) {
      labelsContainerRef.current.style[vertical ? 'width' : 'height'] =
        `${maxDim}px`
    }
  }, [labelRefs])

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  const handlePointerMove = (event) => {
    if (!isDragging || trackRef.current === null || disabled) return
    const nextVals = updateValues(
      calculateValueFromDrag(
        event,
        trackRef.current,
        min,
        max,
        step,
        vertical,
        rtl
      ),
      currentValues,
      distance,
      activeThumbIndex
    )
    setCurrentValues(nextVals)
    onChange?.(nextVals)
  }

  // 偏離 dist（待使用者決定）：dist 依賴為 [currentValues]，mouseup 後 mousemove 閉包仍持有 isDragging=true（dist bug）；
  // 此處每次 render 重新綁定，行為對齊 Vue 版 watch(isDragging)。
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handlePointerMove)
      document.addEventListener('mouseup', handlePointerUp)
    }
    return () => {
      document.removeEventListener('mousemove', handlePointerMove)
      document.removeEventListener('mouseup', handlePointerUp)
    }
  })

  const setTargetValue = (val) => {
    const targetIdx = findClosestIndex(val, currentValues)
    const next = [...currentValues]
    next[targetIdx] = clampValue(val, currentValues, distance, targetIdx)
    setTimeout(() => {
      inputRefs.current[targetIdx].focus()
    })
    setCurrentValues(next)
    onChange?.(next)
  }

  const handleInputChange = (event, index) => {
    setIsDragging(false)
    const val = Number(event.target.value)
    const next = updateValues(val, currentValues, distance, index)
    setCurrentValues(next)
    onChange?.(next)
  }

  const handleTrackMouseDown = (event) => {
    if (trackRef.current === null || event.button !== 0 || disabled) return
    const target = event.target
    if (!(target instanceof HTMLInputElement) && target !== trackRef.current)
      return
    const clickVal = calculateValueFromMouseClick(
      event,
      trackRef.current,
      min,
      max,
      step,
      vertical,
      rtl
    )
    const targetIdx = findClosestIndex(clickVal, currentValues)
    setIsDragging(true)
    setActiveThumbIndex(targetIdx)
    setTargetValue(clickVal)
  }

  const handleLabelMouseDown = (event, labelVal) => {
    if (clickableLabels && !disabled && event.button === 0) {
      setTargetValue(labelVal)
    }
  }

  return (
    <div
      className={classNames(
        'range-slider',
        className,
        {
          'range-slider-vertical': vertical,
          disabled,
        }
      )}
      ref={forkedRef}
      {...rest}
    >
      <div
        className="range-slider-inputs-container"
        onMouseDown={handleTrackMouseDown}
      >
        {currentValues.map((val, index) => {
          const formatted = tooltipsFormat ? tooltipsFormat(val) : undefined
          const valueText =
            typeof formatted === 'string' || typeof formatted === 'number'
              ? String(formatted)
              : undefined
          const label =
            ariaLabels?.[index] ??
            (currentValues.length === 2
              ? index === 0
                ? 'Minimum value'
                : 'Maximum value'
              : `Value ${index + 1}`)

          return (
            <Fragment key={index}>
              <input
                className="range-slider-input"
                type="range"
                min={min}
                max={max}
                step={step}
                value={val}
                name={
                  Array.isArray(name)
                    ? name[index]
                    : name
                      ? `${name}-${index}`
                      : undefined
                }
                role="slider"
                aria-valuemin={min}
                aria-valuemax={max}
                aria-valuenow={val}
                aria-valuetext={valueText}
                aria-orientation={vertical ? 'vertical' : 'horizontal'}
                {...(currentValues.length > 1 && { 'aria-label': label })}
                disabled={disabled}
                onChange={(e) => handleInputChange(e, index)}
                ref={(el) => {
                  inputRefs.current[index] = el
                }}
              />
              {tooltips && (
                <div
                  className="range-slider-tooltip"
                  {...(thumbDimensions && {
                    style: getTooltipStyle(
                      min,
                      max,
                      val,
                      thumbDimensions,
                      vertical,
                      rtl
                    ),
                  })}
                >
                  <div className="range-slider-tooltip-inner">
                    {formatted ?? val}
                  </div>
                  <div className="range-slider-tooltip-arrow" />
                </div>
              )}
            </Fragment>
          )
        })}
        <div
          className="range-slider-track"
          {...(track && {
            style: getTrackGradient(min, max, currentValues, vertical, rtl),
          })}
          ref={trackRef}
        />
      </div>
      {labels && (
        <div className="range-slider-labels-container" ref={labelsContainerRef}>
          {Array.isArray(labels) &&
            labels.map((item, index) => {
              const pct = getLabelPercentage(min, max, labels, item, index)
              const labelVal = getLabelValue(min, max, labels, item, index)
              const itemStyle = Object.assign(
                vertical ? { bottom: pct } : rtl ? { right: pct } : { left: pct },
                typeof item === 'object' && 'style' in item && item.style
              )

              return (
                <div
                  key={index}
                  className={classNames(
                    'range-slider-label',
                    { clickable: clickableLabels },
                    typeof item === 'object' &&
                      'className' in item &&
                      item.className
                  )}
                  style={itemStyle}
                  onMouseDown={(e) => handleLabelMouseDown(e, labelVal)}
                  ref={(el) => {
                    labelRefs.current[index] = el
                  }}
                >
                  {typeof item === 'object' && 'label' in item
                    ? item.label
                    : item}
                </div>
              )
            })}
        </div>
      )}
    </div>
  )
}

CRangeSlider.propTypes = {
  ariaLabels: PropTypes.arrayOf(PropTypes.string.isRequired),
  clickableLabels: PropTypes.bool,
  disabled: PropTypes.bool,
  distance: PropTypes.number,
  labels: PropTypes.any,
  max: PropTypes.number,
  min: PropTypes.number,
  name: PropTypes.oneOfType([PropTypes.array, PropTypes.string]),
  step: PropTypes.number,
  tooltips: PropTypes.bool,
  tooltipsFormat: PropTypes.func,
  track: PropTypes.oneOfType([PropTypes.bool, PropTypes.oneOf(['fill'])]),
  value: PropTypes.oneOfType([PropTypes.array, PropTypes.number]),
  vertical: PropTypes.bool,
}

CRangeSlider.displayName = 'CRangeSlider'

export { CRangeSlider as RangeSlider }
export default CRangeSlider
