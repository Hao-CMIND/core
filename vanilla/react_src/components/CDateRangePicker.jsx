import React, { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { useDebouncedCallback } from '../hooks/useDebouncedCallback.js'
import { CButton } from './CButton.jsx'
import { CFormControlWrapper } from './CFormControlWrapper.jsx'
import { CPicker } from './CPicker.jsx'
import {
  CCalendar,
  formatDateValue,
  getTimeFormatOptions,
  isDateDisabled,
  parseDate,
  parseDateStringOrDate,
} from './CCalendar.jsx'
import { CTimePicker } from './CTimePicker.jsx'

const isMobileDevice = () => {
  if (typeof window === 'undefined') return false
  return (
    /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  )
}

const getFieldName = (name, range, type) => {
  if (type && !Array.isArray(name)) {
    return `${name}-${type}-date`
  }
  if (Array.isArray(name)) {
    return type === 'start' ? name[0] : name[1]
  }
  return name
}

/**
 * CDateRangePicker component.
 * Source: vanilla/react_dist/components/CDateRangePicker.B4tsM9bQ.js
 */
export const CDateRangePicker = ({
  ariaNavNextMonthLabel,
  ariaNavNextYearLabel,
  ariaNavPrevMonthLabel,
  ariaNavPrevYearLabel,
  calendars = 2,
  cancelButton = 'Cancel',
  cancelButtonColor = 'primary',
  cancelButtonSize = 'sm',
  cancelButtonVariant = 'ghost',
  className,
  cleaner = true,
  closeOnSelect = true,
  confirmButton = 'OK',
  confirmButtonColor = 'primary',
  confirmButtonSize = 'sm',
  confirmButtonVariant,
  dayFormat,
  disabled,
  disabledDates,
  endDate,
  feedback,
  feedbackInvalid,
  feedbackValid,
  firstDayOfWeek,
  footer,
  hours,
  id,
  indicator = true,
  inputDateFormat,
  inputDateParse,
  inputOnChangeDelay = 750,
  inputReadOnly,
  invalid,
  label,
  locale = 'default',
  maxDate,
  minDate,
  minutes = true,
  monthFormat,
  name,
  navigation,
  navYearFirst,
  onEndDateChange,
  onHide,
  onStartDateChange,
  onShow,
  onViewChanged,
  placeholder = ['Start date', 'End date'],
  portal = true,
  previewDateOnHover = true,
  range = true,
  ranges,
  rangesButtonsColor = 'secondary',
  rangesButtonsSize,
  rangesButtonsVariant = 'ghost',
  renderDayCell,
  renderMonthCell,
  renderQuarterCell,
  renderYearCell,
  required,
  seconds = true,
  separator = true,
  selectAdjacementDays,
  selectionType = 'day',
  showAdjacementDays,
  showWeekNumber,
  size,
  startDate,
  text,
  timepicker,
  toggler,
  todayButton = 'Today',
  todayButtonColor = 'primary',
  todayButtonSize = 'sm',
  todayButtonVariant,
  tooltipFeedback,
  valid,
  visible,
  weekdayFormat,
  weekNumbersLabel,
  yearFormat,
  calendarDate,
  ref,
  ...rest
}) => {
  const endInputRef = useRef(null)
  const startInputRef = useRef(null)
  const formRef = useRef(null)

  const [activeCalendarDate, setActiveCalendarDate] = useState(
    calendarDate ?? startDate ?? endDate ?? null
  )
  const [currentEndDate, setCurrentEndDate] = useState(endDate ?? null)
  const [maxBound, setMaxBound] = useState(maxDate ?? null)
  const [minBound, setMinBound] = useState(minDate ?? null)
  const [currentStartDate, setCurrentStartDate] = useState(startDate ?? null)
  const [isOpen, setIsOpen] = useState(visible)
  const [snapshotStart, setSnapshotStart] = useState(startDate ?? null)
  const [snapshotEnd, setSnapshotEnd] = useState(endDate ?? null)
  const [hoverStart, setHoverStart] = useState(null)
  const [hoverEnd, setHoverEnd] = useState(null)
  const [validationState, setValidationState] = useState(
    valid ?? (invalid !== true && undefined)
  )
  const [selectingEnd, setSelectingEnd] = useState(false)

  const isMobile = isMobileDevice()
  const effectiveCalendars = isMobile ? 1 : calendars

  useEffect(() => {
    setValidationState(valid ?? (invalid !== true && undefined))
  }, [valid, invalid])

  useEffect(() => {
    if (startDate) {
      setCurrentStartDate(startDate)
      setActiveCalendarDate(startDate)
      updateInputValue(startInputRef.current, startDate)
    }
  }, [startDate])

  useEffect(() => {
    if (endDate) {
      setCurrentEndDate(endDate)
      updateInputValue(endInputRef.current, endDate)
    }
  }, [endDate])

  useEffect(() => {
    if (maxDate) setMaxBound(maxDate)
  }, [maxDate])

  useEffect(() => {
    if (minDate) setMinBound(minDate)
  }, [minDate])

  useEffect(() => {
    if (startInputRef.current && startInputRef.current.form) {
      formRef.current = startInputRef.current.form
    }
  }, [])

  const checkValidation = (form) => {
    if (form.classList.contains('was-validated')) {
      if ((range && currentStartDate && currentEndDate) || (!range && currentStartDate)) {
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
  }, [currentStartDate, currentEndDate, range])

  const formatDateToString = (val) => {
    if (inputDateFormat) {
      const d =
        val instanceof Date
          ? new Date(val)
          : parseDateStringOrDate(val, selectionType)
      return !d || (d instanceof Date && Number.isNaN(d.getTime()))
        ? ''
        : inputDateFormat(d)
    }
    if (selectionType !== 'day') return String(val)
    const d = new Date(val)
    if (Number.isNaN(d.getTime())) return ''
    return timepicker
      ? d.toLocaleString(locale, {
          year: 'numeric',
          month: 'numeric',
          day: 'numeric',
          ...getTimeFormatOptions(minutes, seconds),
        })
      : d.toLocaleDateString(locale)
  }

  const formatOutput = (val) =>
    !val || (val instanceof Date && Number.isNaN(val.getTime()))
      ? undefined
      : String(
          formatDateToString(
            val instanceof Date ? formatDateValue(val, selectionType) : val
          )
        )

  const updateInputValue = (input, val) => {
    if (input) {
      input.value = val ? formatDateToString(val) : ''
    }
  }

  const handleClear = (event) => {
    event.stopPropagation()
    setCurrentStartDate(null)
    setCurrentEndDate(null)
    updateInputValue(startInputRef.current, null)
    updateInputValue(endInputRef.current, null)
    onStartDateChange?.(null)
    onEndDateChange?.(null)
  }

  const handleEndDateSelected = (val) => {
    setCurrentEndDate(val)
    updateInputValue(endInputRef.current, val)
    setHoverEnd(null)
    onEndDateChange?.(val, formatOutput(val))
    if (!(timepicker || footer) && closeOnSelect && currentStartDate !== null) {
      setIsOpen(false)
    }
  }

  const handleStartDateSelected = (val) => {
    setCurrentStartDate(val)
    updateInputValue(startInputRef.current, val)
    setHoverStart(null)
    onStartDateChange?.(val, formatOutput(val))
    if (!(timepicker || footer) && closeOnSelect && !range) {
      setIsOpen(false)
    }
  }

  const handleDebouncedInput = useDebouncedCallback((val, type) => {
    let parsed = null
    if (inputDateParse) {
      parsed = inputDateParse(val)
    } else if (selectionType === 'day') {
      parsed = parseDate(
        val,
        locale,
        Boolean(timepicker),
        selectionType
      )
    } else {
      parsed = parseDateStringOrDate(val, selectionType)
    }

    if (
      parsed instanceof Date &&
      isDateDisabled(
        parsed,
        minBound ? parseDateStringOrDate(minBound, selectionType) : null,
        maxBound ? parseDateStringOrDate(maxBound, selectionType) : null,
        disabledDates
      )
    ) {
      return
    }

    const isStart = type === 'start'
    const targetInput = isStart ? startInputRef : endInputRef
    const setter = isStart ? setCurrentStartDate : setCurrentEndDate
    const callback = isStart ? onStartDateChange : onEndDateChange
    let resolved = parsed ?? null

    if (resolved instanceof Date && resolved.getTime()) {
      if (selectionType !== 'day') {
        resolved = formatDateValue(resolved, selectionType)
      }
      setActiveCalendarDate(resolved)
      updateInputValue(targetInput.current, resolved)
    }
    setter(resolved)
    callback?.(resolved, formatOutput(resolved))
  }, inputOnChangeDelay)

  const renderSingleInput = (type) => {
    const isStart = type === 'start'
    const hoverVal = isStart ? hoverStart : hoverEnd
    const targetRef = isStart ? startInputRef : endInputRef
    const placeholderText = isStart
      ? Array.isArray(placeholder)
        ? placeholder[0]
        : placeholder
      : placeholder[1]

    const inputElement = (
      <input
        autoComplete="off"
        className={classNames('date-picker-input', { hover: hoverVal })}
        disabled={disabled}
        {...(id && { id: getFieldName(id, range, type) })}
        {...(name && { name: getFieldName(name, range, type) })}
        {...(id &&
          !Array.isArray(id) &&
          !name && {
            name: isStart
              ? range
                ? `${id}-start-date`
                : `${id}-date`
              : `${id}-end-date`,
          })}
        placeholder={placeholderText}
        readOnly={inputReadOnly}
        required={required}
        onChange={(e) => handleDebouncedInput(e.target.value, type)}
        onClick={() => setSelectingEnd(!isStart)}
        ref={targetRef}
      />
    )

    return previewDateOnHover && !disabled ? (
      <div className="date-picker-input-wrapper">
        {inputElement}
        {hoverVal && (
          <input
            className="date-picker-input date-picker-input-preview"
            readOnly
            value={formatDateToString(hoverVal)}
          />
        )}
      </div>
    ) : (
      inputElement
    )
  }

  const renderInputGroup = () => (
    <div className="date-picker-input-group">
      {renderSingleInput('start')}
      {range && separator !== false && <div className="date-picker-separator" />}
      {range && renderSingleInput('end')}
      {indicator && (
        <div
          className="date-picker-indicator"
          {...(!disabled && {
            onClick: () => setIsOpen(!isOpen),
            onKeyDown: (e) => {
              if (e.key === 'Enter') setIsOpen(!isOpen)
            },
            tabIndex: 0,
          })}
        />
      )}
      {cleaner && (currentStartDate || currentEndDate) && (
        <div className="date-picker-cleaner" onClick={handleClear} />
      )}
    </div>
  )

  const footerActions = (
    <div className="date-picker-footer">
      {todayButton && (
        <CButton
          className="me-auto"
          color={todayButtonColor}
          disabled={isDateDisabled(
            new Date(new Date().setHours(0, 0, 0, 0)),
            minBound ? parseDateStringOrDate(minBound, selectionType) : null,
            maxBound ? parseDateStringOrDate(maxBound, selectionType) : null,
            disabledDates
          )}
          size={todayButtonSize}
          variant={todayButtonVariant}
          onClick={() => {
            const today = new Date()
            handleStartDateSelected(today)
            if (range) handleEndDateSelected(today)
            setActiveCalendarDate(today)
          }}
        >
          {todayButton}
        </CButton>
      )}
      {cancelButton && (
        <CButton
          color={cancelButtonColor}
          size={cancelButtonSize}
          variant={cancelButtonVariant}
          onClick={() => {
            handleStartDateSelected(snapshotStart)
            if (range) handleEndDateSelected(snapshotEnd)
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
      {...(id && !Array.isArray(id) && { id })}
      invalid={validationState === false}
      label={label}
      text={text}
      tooltipFeedback={tooltipFeedback}
      valid={validationState}
    >
      <CPicker
        className={classNames(
          'date-picker',
          {
            [`date-picker-${size}`]: size,
            disabled,
            'is-invalid': validationState === false,
            'is-valid': validationState,
          },
          className
        )}
        disabled={disabled}
        dropdownClassNames="date-picker-dropdown"
        footer={footer || Boolean(timepicker)}
        footerContent={footerActions}
        toggler={toggler ?? renderInputGroup()}
        portal={portal}
        onHide={() => {
          setHoverStart(null)
          setHoverEnd(null)
          setIsOpen(false)
          onHide?.()
        }}
        onShow={() => {
          setSnapshotStart(currentStartDate)
          setSnapshotEnd(currentEndDate)
          setIsOpen(true)
          onShow?.()
        }}
        visible={isOpen}
        ref={ref}
        {...rest}
      >
        <div className="date-picker-body">
          {ranges && (
            <div className="date-picker-ranges">
              {Object.keys(ranges).map((key, index) => (
                <CButton
                  key={index}
                  color={rangesButtonsColor}
                  onClick={() => {
                    handleStartDateSelected(ranges[key][0])
                    handleEndDateSelected(ranges[key][1])
                  }}
                  size={rangesButtonsSize}
                  variant={rangesButtonsVariant}
                >
                  {key}
                </CButton>
              ))}
            </div>
          )}
          <CCalendar
            ariaNavNextMonthLabel={ariaNavNextMonthLabel}
            ariaNavNextYearLabel={ariaNavNextYearLabel}
            ariaNavPrevMonthLabel={ariaNavPrevMonthLabel}
            ariaNavPrevYearLabel={ariaNavPrevYearLabel}
            calendarDate={activeCalendarDate}
            calendars={effectiveCalendars}
            className="date-picker-calendars"
            dayFormat={dayFormat}
            disabledDates={disabledDates}
            endDate={currentEndDate}
            firstDayOfWeek={firstDayOfWeek}
            locale={locale}
            maxDate={maxBound}
            minDate={minBound}
            monthFormat={monthFormat}
            navigation={navigation}
            navYearFirst={navYearFirst}
            onCalendarDateChange={setActiveCalendarDate}
            onDateHover={(d) => {
              if (previewDateOnHover) {
                if (selectingEnd) {
                  setHoverEnd(d)
                } else {
                  setHoverStart(d)
                }
              }
            }}
            onEndDateChange={handleEndDateSelected}
            onStartDateChange={handleStartDateSelected}
            onViewChanged={onViewChanged}
            renderDayCell={renderDayCell}
            renderMonthCell={renderMonthCell}
            renderQuarterCell={renderQuarterCell}
            renderYearCell={renderYearCell}
            selectAdjacementDays={selectAdjacementDays}
            selectionType={selectionType}
            showAdjacementDays={showAdjacementDays}
            showWeekNumber={showWeekNumber}
            startDate={currentStartDate}
            weekdayFormat={weekdayFormat}
            weekNumbersLabel={weekNumbersLabel}
            yearFormat={yearFormat}
          />
          {timepicker && (
            <div className="date-picker-timepickers">
              <CTimePicker
                container="inline"
                disabled={disabled}
                hours={hours}
                minutes={minutes}
                seconds={seconds}
                time={currentStartDate}
                onTimeChange={(val) => {
                  if (val) {
                    const next = currentStartDate ? new Date(currentStartDate) : new Date()
                    const timeObj = new Date(`1970-01-01 ${val}`)
                    next.setHours(timeObj.getHours(), timeObj.getMinutes(), timeObj.getSeconds())
                    handleStartDateSelected(next)
                  }
                }}
              />
              {range && (
                <CTimePicker
                  container="inline"
                  disabled={disabled}
                  hours={hours}
                  minutes={minutes}
                  seconds={seconds}
                  time={currentEndDate}
                  onTimeChange={(val) => {
                    if (val) {
                      const next = currentEndDate ? new Date(currentEndDate) : new Date()
                      const timeObj = new Date(`1970-01-01 ${val}`)
                      next.setHours(timeObj.getHours(), timeObj.getMinutes(), timeObj.getSeconds())
                      handleEndDateSelected(next)
                    }
                  }}
                />
              )}
            </div>
          )}
        </div>
      </CPicker>
    </CFormControlWrapper>
  )
}

CDateRangePicker.propTypes = {
  ariaNavNextMonthLabel: PropTypes.string,
  ariaNavNextYearLabel: PropTypes.string,
  ariaNavPrevMonthLabel: PropTypes.string,
  ariaNavPrevYearLabel: PropTypes.string,
  calendarDate: PropTypes.instanceOf(Date),
  calendars: PropTypes.number,
  cancelButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  cancelButtonColor: PropTypes.string,
  cancelButtonSize: PropTypes.string,
  cancelButtonVariant: PropTypes.string,
  className: PropTypes.string,
  cleaner: PropTypes.bool,
  closeOnSelect: PropTypes.bool,
  confirmButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  confirmButtonColor: PropTypes.string,
  confirmButtonSize: PropTypes.string,
  confirmButtonVariant: PropTypes.string,
  dayFormat: PropTypes.string,
  disabled: PropTypes.bool,
  disabledDates: PropTypes.any,
  endDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  feedback: PropTypes.node,
  feedbackInvalid: PropTypes.node,
  feedbackValid: PropTypes.node,
  firstDayOfWeek: PropTypes.number,
  footer: PropTypes.bool,
  hours: PropTypes.any,
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  indicator: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  inputDateFormat: PropTypes.func,
  inputDateParse: PropTypes.func,
  inputOnChangeDelay: PropTypes.number,
  inputReadOnly: PropTypes.bool,
  invalid: PropTypes.bool,
  label: PropTypes.node,
  locale: PropTypes.string,
  maxDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  minDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  minutes: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.arrayOf(PropTypes.number.isRequired),
    PropTypes.func,
  ]),
  monthFormat: PropTypes.string,
  name: PropTypes.oneOfType([PropTypes.string, PropTypes.any]),
  navigation: PropTypes.bool,
  navYearFirst: PropTypes.bool,
  onEndDateChange: PropTypes.func,
  onHide: PropTypes.func,
  onShow: PropTypes.func,
  onStartDateChange: PropTypes.func,
  onViewChanged: PropTypes.func,
  placeholder: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string.isRequired),
  ]),
  portal: PropTypes.bool,
  previewDateOnHover: PropTypes.bool,
  range: PropTypes.bool,
  ranges: PropTypes.object,
  rangesButtonsColor: PropTypes.string,
  rangesButtonsSize: PropTypes.string,
  rangesButtonsVariant: PropTypes.string,
  renderDayCell: PropTypes.func,
  renderMonthCell: PropTypes.func,
  renderQuarterCell: PropTypes.func,
  renderYearCell: PropTypes.func,
  required: PropTypes.bool,
  seconds: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.arrayOf(PropTypes.number.isRequired),
    PropTypes.func,
  ]),
  selectAdjacementDays: PropTypes.bool,
  selectionType: PropTypes.oneOf(['day', 'week', 'month', 'quarter', 'year']),
  separator: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  showAdjacementDays: PropTypes.bool,
  showWeekNumber: PropTypes.bool,
  size: PropTypes.oneOf(['sm', 'lg']),
  startDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  text: PropTypes.node,
  timepicker: PropTypes.bool,
  todayButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  todayButtonColor: PropTypes.string,
  todayButtonSize: PropTypes.string,
  todayButtonVariant: PropTypes.string,
  tooltipFeedback: PropTypes.bool,
  valid: PropTypes.bool,
  visible: PropTypes.bool,
  weekdayFormat: PropTypes.number,
  weekNumbersLabel: PropTypes.string,
  yearFormat: PropTypes.string,
}

CDateRangePicker.displayName = 'CDateRangePicker'
