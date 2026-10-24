import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { useDebouncedCallback } from '../hooks/useDebouncedCallback.js'
import { CButton } from './CButton.jsx'
import { CFormControlWrapper } from './CFormControlWrapper.jsx'
import { CPicker } from './CPicker.jsx'
import { CTimePickerRollCol } from './CTimePickerRollCol.jsx'

export const to24Hours = (meridiem, hour12) =>
  meridiem === 'am' && hour12 === 12
    ? 0
    : meridiem === 'am'
      ? hour12
      : meridiem === 'pm' && hour12 === 12
        ? 12
        : hour12 + 12

export const to12Hours = (hour24) => hour24 % 12 || 12

export const parseTime = (val) => {
  if (!val) return null
  if (val instanceof Date) return val
  const d = new Date(`1970-01-01 ${val}`)
  return Number.isNaN(d.getTime()) ? null : d
}

export const getMeridiem = (date, locale) => {
  const str = date.toLocaleTimeString(locale)
  return str.includes('AM')
    ? 'am'
    : str.includes('PM') || date.getHours() >= 12
      ? 'pm'
      : 'am'
}

const hasLeadingZero = (locale) =>
  new Date(2020, 0, 1, 7, 5, 7).toLocaleTimeString(locale).startsWith('0')

const hasMeridiemInLocale = (locale) =>
  ['am', 'AM', 'pm', 'PM'].some((m) =>
    new Date().toLocaleString(locale).includes(m)
  )

const formatTimeItems = (items, locale, type, hour12) => {
  const sample = new Date()
  const leading = hasLeadingZero(locale)
  const hourCycle = hour12 === undefined ? undefined : hour12 ? 'h12' : 'h23'
  const formatter = new Intl.DateTimeFormat(locale, {
    hour: leading ? '2-digit' : 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hourCycle,
  })

  return items.map((num) => {
    if (type === 'hour') sample.setHours(num)
    if (type === 'minute') sample.setMinutes(num)
    if (type === 'second') sample.setSeconds(num)
    return {
      value: num,
      label:
        formatter.formatToParts(sample).find((part) => part.type === type)
          ?.value || '',
    }
  })
}

export const getTimeLists = (
  locale,
  ampm = 'auto',
  customHours = [],
  customMinutes = [],
  customSeconds = []
) => {
  const is12 = (ampm === 'auto' && hasMeridiemInLocale(locale)) || ampm === true
  const maxHours = is12 ? 12 : 24

  const rawHours =
    Array.isArray(customHours) && customHours.length > 0
      ? customHours
      : typeof customHours === 'function'
        ? Array.from({ length: maxHours }, (_, i) => (is12 ? i + 1 : i)).filter(
            customHours
          )
        : Array.from({ length: maxHours }, (_, i) => (is12 ? i + 1 : i))

  const rawMinutes =
    Array.isArray(customMinutes) && customMinutes.length > 0
      ? customMinutes
      : typeof customMinutes === 'function'
        ? Array.from({ length: 60 }, (_, i) => i).filter(customMinutes)
        : Array.from({ length: 60 }, (_, i) => i)

  const rawSeconds =
    Array.isArray(customSeconds) && customSeconds.length > 0
      ? customSeconds
      : typeof customSeconds === 'function'
        ? Array.from({ length: 60 }, (_, i) => i).filter(customSeconds)
        : Array.from({ length: 60 }, (_, i) => i)

  return {
    listOfHours: formatTimeItems(rawHours, locale, 'hour', is12),
    listOfMinutes: formatTimeItems(rawMinutes, locale, 'minute'),
    listOfSeconds: formatTimeItems(rawSeconds, locale, 'second'),
    hour12: is12,
  }
}

const getHourValue = (date, locale, ampm = 'auto') => {
  if (!date) return ''
  const is12 = (ampm === 'auto' && hasMeridiemInLocale(locale)) || ampm === true
  return is12 ? to12Hours(date.getHours()) : date.getHours()
}

const isValidTimeString = (val) => {
  const d = new Date(`1970-01-01 ${val}`)
  return d instanceof Date && !Number.isNaN(d.getTime())
}

/**
 * CTimePicker component.
 * Source: vanilla/react_dist/components/CTimePicker.Cwkzi_zx.js
 */
export const CTimePicker = ({
  ampm = 'auto',
  ariaSelectHoursLabel = 'Select hours',
  ariaSelectMeridiemLabel = 'Select AM/PM',
  ariaSelectMinutesLabel = 'Select minutes',
  ariaSelectSecondsLabel = 'Select seconds',
  cancelButton = 'Cancel',
  cancelButtonColor = 'primary',
  cancelButtonSize = 'sm',
  cancelButtonVariant = 'ghost',
  className,
  cleaner = true,
  confirmButton = 'OK',
  confirmButtonColor = 'primary',
  confirmButtonSize = 'sm',
  confirmButtonVariant,
  container = 'dropdown',
  disabled,
  feedback,
  feedbackInvalid,
  feedbackValid,
  footer = true,
  hours,
  id,
  indicator = true,
  inputOnChangeDelay = 750,
  inputReadOnly,
  invalid,
  label,
  locale = 'default',
  minutes = true,
  name,
  onTimeChange,
  onHide,
  onShow,
  placeholder = 'Select time',
  portal = false,
  required,
  seconds = true,
  size,
  text,
  time,
  tooltipFeedback,
  valid,
  variant = 'roll',
  visible = false,
  ref,
  ...rest
}) => {
  const formRef = useRef(null)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)
  const columnRefs = useRef([])

  const [currentTime, setCurrentTime] = useState(parseTime(time))
  const [snapshotTime, setSnapshotTime] = useState(null)
  const [validationState, setValidationState] = useState(
    valid ?? (invalid !== true && undefined)
  )
  const [currentMeridiem, setCurrentMeridiem] = useState(
    currentTime ? getMeridiem(new Date(currentTime), locale) : null
  )
  const [isOpen, setIsOpen] = useState(visible)
  const [timeConfig, setTimeConfig] = useState({
    listOfHours: [],
    listOfMinutes: [],
    listOfSeconds: [],
    hour12: false,
  })

  useEffect(() => {
    setCurrentTime(time ? parseTime(time) : null)
  }, [time])

  useEffect(() => {
    setValidationState(valid ?? (invalid !== true && undefined))
  }, [valid, invalid])

  useEffect(() => {
    const config = getTimeLists(locale, ampm, hours, minutes, seconds)
    setTimeConfig(config)
    if (inputRef.current) {
      inputRef.current.value = currentTime
        ? currentTime.toLocaleTimeString(locale, {
            hour12: config && config.hour12,
            hour: 'numeric',
            ...(minutes && { minute: 'numeric' }),
            ...(seconds && { second: 'numeric' }),
          })
        : ''
    }
    if (currentTime) {
      setCurrentMeridiem(getMeridiem(new Date(currentTime), locale))
    }
  }, [currentTime, locale, ampm, hours, minutes, seconds])

  useEffect(() => {
    if (inputRef.current && inputRef.current.form) {
      formRef.current = inputRef.current.form
    }
  }, [])

  const checkValidation = (form) => {
    if (form.classList.contains('was-validated')) {
      if (currentTime) {
        setValidationState(true)
        return
      }
      setValidationState(false)
    }
  }

  useEffect(() => {
    const form = formRef.current
    if (!form) return
    const handleSubmit = (e) => {
      setTimeout(() => checkValidation(e.target))
    }
    form.addEventListener('submit', handleSubmit)
    checkValidation(form)
    return () => {
      form.removeEventListener('submit', handleSubmit)
    }
  }, [currentTime])

  const handleClear = (event) => {
    event.stopPropagation()
    setCurrentTime(null)
    onTimeChange?.(null)
  }

  const handleDebouncedInput = useDebouncedCallback((val) => {
    if (isValidTimeString(val)) {
      const parsed = parseTime(val)
      setCurrentTime(parsed)
      if (parsed) {
        onTimeChange?.(parsed.toTimeString(), parsed.toLocaleTimeString(), parsed)
      } else {
        onTimeChange?.(null)
      }
    } else {
      onTimeChange?.(null)
    }
  }, inputOnChangeDelay)

  const handleTimePartSelect = (type, val) => {
    const base = currentTime ? new Date(currentTime) : new Date(1970, 0, 1)

    if (type === 'meridiem') {
      const h = base.getHours()
      if (val === 'am') {
        setCurrentMeridiem('am')
        if (h >= 12) base.setHours(h - 12)
      }
      if (val === 'pm') {
        setCurrentMeridiem('pm')
        if (h < 12) base.setHours(h + 12)
      }
    }
    if (type === 'hours') {
      if (timeConfig.hour12) {
        base.setHours(to24Hours(currentMeridiem ?? 'am', Number.parseInt(val, 10)))
      } else {
        base.setHours(Number.parseInt(val, 10))
      }
    }
    if (type === 'minutes') {
      base.setMinutes(Number.parseInt(val, 10))
    }
    if (type === 'seconds') {
      base.setSeconds(Number.parseInt(val, 10))
    }

    const nextDate = new Date(base)
    setCurrentTime(nextDate)
    onTimeChange?.(
      nextDate.toTimeString(),
      nextDate.toLocaleTimeString(),
      nextDate
    )
  }

  const renderInputGroup = () => (
    <div className="time-picker-input-group">
      <input
        autoComplete="off"
        className="time-picker-input"
        disabled={disabled}
        id={id}
        name={name}
        onChange={(e) => handleDebouncedInput(e.target.value)}
        placeholder={placeholder}
        readOnly={inputReadOnly}
        required={required}
        ref={inputRef}
      />
      {indicator && (
        <div
          className="time-picker-indicator"
          {...(!disabled && {
            onClick: () => setIsOpen(!isOpen),
            onKeyDown: (e) => {
              if (e.key === 'Enter') setIsOpen(!isOpen)
            },
            tabIndex: 0,
          })}
        />
      )}
      {cleaner && currentTime && (
        <div className="time-picker-cleaner" onClick={handleClear} />
      )}
    </div>
  )

  const renderSelectVariant = () => (
    <React.Fragment>
      <span className="time-picker-inline-icon" />
      <select
        className="time-picker-inline-select"
        disabled={disabled}
        onChange={(e) => handleTimePartSelect('hours', e.target.value)}
        value={getHourValue(currentTime, locale, ampm)}
        aria-label={ariaSelectHoursLabel}
      >
        {timeConfig.listOfHours.map((item, idx) => (
          <option key={idx} value={item.value.toString()}>
            {item.label}
          </option>
        ))}
      </select>
      {minutes && (
        <React.Fragment>
          <span>:</span>
          <select
            className="time-picker-inline-select"
            disabled={disabled}
            onChange={(e) => handleTimePartSelect('minutes', e.target.value)}
            value={currentTime ? currentTime.getMinutes() : ''}
            aria-label={ariaSelectMinutesLabel}
          >
            {timeConfig.listOfMinutes.map((item, idx) => (
              <option key={idx} value={item.value.toString()}>
                {item.label}
              </option>
            ))}
          </select>
        </React.Fragment>
      )}
      {seconds && (
        <React.Fragment>
          <span>:</span>
          <select
            className="time-picker-inline-select"
            disabled={disabled}
            onChange={(e) => handleTimePartSelect('seconds', e.target.value)}
            value={currentTime ? currentTime.getSeconds() : ''}
            aria-label={ariaSelectSecondsLabel}
          >
            {timeConfig.listOfSeconds.map((item, idx) => (
              <option key={idx} value={item.value.toString()}>
                {item.label}
              </option>
            ))}
          </select>
        </React.Fragment>
      )}
      {timeConfig.hour12 && (
        <select
          className="time-picker-inline-select"
          disabled={disabled}
          onChange={(e) => handleTimePartSelect('meridiem', e.target.value)}
          value={currentMeridiem ?? 'am'}
          aria-label={ariaSelectMeridiemLabel}
        >
          <option value="am">AM</option>
          <option value="pm">PM</option>
        </select>
      )}
    </React.Fragment>
  )

  const renderRollVariant = () => (
    <React.Fragment>
      <CTimePickerRollCol
        ariaLabel={ariaSelectHoursLabel}
        columnIndex={0}
        columnRefs={columnRefs.current}
        elements={timeConfig.listOfHours}
        onClick={(val) => handleTimePartSelect('hours', String(val))}
        selected={getHourValue(currentTime, locale, ampm)}
        ref={(el) => {
          columnRefs.current[0] = el
        }}
      />
      {minutes && (
        <CTimePickerRollCol
          ariaLabel={ariaSelectMinutesLabel}
          columnIndex={1}
          columnRefs={columnRefs.current}
          elements={timeConfig.listOfMinutes}
          onClick={(val) => handleTimePartSelect('minutes', String(val))}
          selected={currentTime ? currentTime.getMinutes() : ''}
          ref={(el) => {
            columnRefs.current[1] = el
          }}
        />
      )}
      {seconds && (
        <CTimePickerRollCol
          ariaLabel={ariaSelectSecondsLabel}
          columnIndex={minutes ? 2 : 1}
          columnRefs={columnRefs.current}
          elements={timeConfig.listOfSeconds}
          onClick={(val) => handleTimePartSelect('seconds', String(val))}
          selected={currentTime ? currentTime.getSeconds() : ''}
          ref={(el) => {
            columnRefs.current[minutes ? 2 : 1] = el
          }}
        />
      )}
      {timeConfig.hour12 && (
        <CTimePickerRollCol
          ariaLabel={ariaSelectMeridiemLabel}
          columnIndex={Number(Boolean(minutes)) + Number(Boolean(seconds)) + 1}
          columnRefs={columnRefs.current}
          elements={[
            { value: 'am', label: 'AM' },
            { value: 'pm', label: 'PM' },
          ]}
          onClick={(val) => handleTimePartSelect('meridiem', String(val))}
          selected={currentMeridiem}
          ref={(el) => {
            columnRefs.current[
              Number(Boolean(minutes)) + Number(Boolean(seconds)) + 1
            ] = el
          }}
        />
      )}
    </React.Fragment>
  )

  const footerActions = (
    <div className="time-picker-footer">
      {cancelButton && (
        <CButton
          color={cancelButtonColor}
          size={cancelButtonSize}
          variant={cancelButtonVariant}
          onClick={() => {
            if (snapshotTime) {
              setCurrentTime(new Date(snapshotTime))
            } else if (currentTime) {
              setCurrentTime(null)
              setCurrentMeridiem(null)
              onTimeChange?.(null)
            }
            setIsOpen(false)
          }}
        >
          {cancelButton}
        </CButton>
      )}
      {confirmButton && (
        <CButton
          color={confirmButtonColor}
          size={confirmButtonSize}
          variant={confirmButtonVariant}
          onClick={() => setIsOpen(false)}
        >
          {confirmButton}
        </CButton>
      )}
    </div>
  )

  return (
    <CFormControlWrapper
      describedby={rest['aria-describedby']}
      feedback={feedback}
      feedbackInvalid={feedbackInvalid}
      feedbackValid={feedbackValid}
      id={id}
      invalid={validationState === false}
      label={label}
      text={text}
      tooltipFeedback={tooltipFeedback}
      valid={validationState}
    >
      <CPicker
        className={classNames(
          'time-picker',
          {
            [`time-picker-${size}`]: size,
            disabled,
            'is-invalid': validationState === false,
            'is-valid': validationState,
          },
          className
        )}
        container={container}
        disabled={disabled}
        dropdownClassNames="time-picker-dropdown"
        footer={footer}
        footerContent={footerActions}
        onHide={() => {
          setIsOpen(false)
          onHide?.()
        }}
        onShow={() => {
          setSnapshotTime(currentTime ? new Date(currentTime) : null)
          setIsOpen(true)
          onShow?.()
        }}
        portal={portal}
        toggler={renderInputGroup()}
        visible={isOpen}
        ref={ref}
        {...rest}
      >
        <div
          className={classNames('time-picker-body', {
            'time-picker-roll': variant === 'roll',
          })}
          {...(variant !== 'select' && { role: 'group' })}
          ref={bodyRef}
        >
          {variant === 'select' ? renderSelectVariant() : renderRollVariant()}
        </div>
      </CPicker>
    </CFormControlWrapper>
  )
}

CTimePicker.propTypes = {
  ampm: PropTypes.oneOfType([PropTypes.oneOf(['auto']), PropTypes.bool]),
  ariaSelectHoursLabel: PropTypes.string,
  ariaSelectMeridiemLabel: PropTypes.string,
  ariaSelectMinutesLabel: PropTypes.string,
  ariaSelectSecondsLabel: PropTypes.string,
  cancelButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  cancelButtonColor: PropTypes.string,
  cancelButtonSize: PropTypes.string,
  cancelButtonVariant: PropTypes.string,
  className: PropTypes.string,
  cleaner: PropTypes.bool,
  confirmButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  confirmButtonColor: PropTypes.string,
  confirmButtonSize: PropTypes.string,
  confirmButtonVariant: PropTypes.string,
  container: PropTypes.any,
  disabled: PropTypes.bool,
  feedback: PropTypes.node,
  feedbackInvalid: PropTypes.node,
  feedbackValid: PropTypes.node,
  footer: PropTypes.bool,
  hours: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.number.isRequired),
    PropTypes.func,
  ]),
  id: PropTypes.string,
  indicator: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  inputOnChangeDelay: PropTypes.number,
  inputReadOnly: PropTypes.bool,
  invalid: PropTypes.bool,
  label: PropTypes.node,
  locale: PropTypes.string,
  minutes: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.arrayOf(PropTypes.number.isRequired),
    PropTypes.func,
  ]),
  name: PropTypes.string,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  onTimeChange: PropTypes.func,
  placeholder: PropTypes.string,
  portal: PropTypes.bool,
  required: PropTypes.bool,
  seconds: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.arrayOf(PropTypes.number.isRequired),
    PropTypes.func,
  ]),
  size: PropTypes.oneOf(['sm', 'lg']),
  text: PropTypes.node,
  time: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  tooltipFeedback: PropTypes.bool,
  valid: PropTypes.bool,
  variant: PropTypes.oneOf(['roll', 'select']),
  visible: PropTypes.bool,
}

CTimePicker.displayName = 'CTimePicker'
