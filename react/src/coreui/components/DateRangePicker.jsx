import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { useDebouncedCallback } from '../hooks/useDebouncedCallback.js'
import { CButton } from './Button.jsx'
import { CFormControlWrapper } from './FormControlWrapper.jsx'
import { CPicker } from './Picker.jsx'
import {
  CCalendar,
  formatDateValue,
  getTimeFormatOptions,
  isDateDisabled,
  parseDate,
  parseDateStringOrDate,
} from './Calendar.jsx'
import { CTimePicker } from './TimePicker.jsx'

// dist 以第三方 UA 偵測套件（react-device-detect / ua-parser-js）於模組載入時求值 isMobile；
// 目前 package.json 未含該套件，改以原生 navigator 判斷（待使用者決定是否補回依賴）
const isMobile =
  typeof window !== 'undefined' &&
  (/Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  ) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))

const getFieldName = (name, range, type) =>
  range && !Array.isArray(name)
    ? `${name}-${type}-date`
    : Array.isArray(name)
      ? type === 'start'
        ? name[0]
        : name[1]
      : name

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
  calendarDate = startDate || endDate || null,
  ref,
  ...rest
}) => {
  const endInputRef = useRef(null)
  const startInputRef = useRef(null)
  const formRef = useRef(null)

  const [activeCalendarDate, setActiveCalendarDate] = useState(calendarDate)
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
      if (
        (range && currentStartDate && currentEndDate) ||
        (!range && currentStartDate)
      ) {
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
  }, [currentStartDate, currentEndDate])

  const formatDateToString = (val) => {
    if (inputDateFormat) {
      const date =
        val instanceof Date
          ? new Date(val)
          : parseDateStringOrDate(val, selectionType)
      return !date || (date instanceof Date && Number.isNaN(date.getTime()))
        ? ''
        : inputDateFormat(date)
    }
    if (selectionType !== 'day') return val
    const date = new Date(val)
    return Number.isNaN(date.getTime())
      ? ''
      : timepicker
        ? date.toLocaleString(locale, {
            year: 'numeric',
            month: 'numeric',
            day: 'numeric',
            ...getTimeFormatOptions(minutes, seconds),
          })
        : date.toLocaleDateString(locale)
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
      if (val) {
        input.value = formatDateToString(val)
        return
      }
      input.value = ''
    }
  }

  const handleHover = (val) => {
    if (previewDateOnHover) {
      if (selectingEnd) {
        setHoverEnd(val)
      } else {
        setHoverStart(val)
      }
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

  const handleEndDateChange = (val) => {
    setCurrentEndDate(val)
    updateInputValue(endInputRef.current, val)
    setHoverEnd(null)
    onEndDateChange?.(val, formatOutput(val))
    if (!(timepicker || footer) && closeOnSelect && currentStartDate !== null) {
      setIsOpen(false)
    }
  }

  const handleStartDateChange = (val) => {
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
    parsed = inputDateParse
      ? inputDateParse(val)
      : selectionType === 'day'
        ? parseDate(
            val,
            locale,
            timepicker,
            selectionType,
            getTimeFormatOptions(minutes, seconds)
          )
        : parseDateStringOrDate(val, selectionType)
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
    const inputRef = isStart ? startInputRef : endInputRef
    const setDate = isStart ? setCurrentStartDate : setCurrentEndDate
    const callback = isStart ? onStartDateChange : onEndDateChange
    const resolved = parsed ?? null
    let value = resolved
    if (resolved instanceof Date && resolved.getTime()) {
      if (selectionType !== 'day') {
        value = formatDateValue(resolved, selectionType)
      }
      setActiveCalendarDate(value)
      updateInputValue(inputRef.current, value)
    }
    setDate(value)
    callback?.(value, formatOutput(value))
  }, inputOnChangeDelay)

  const renderInput = (type) => {
    const isStart = type === 'start'
    const hoverValue = isStart ? hoverStart : hoverEnd
    const inputRef = isStart ? startInputRef : endInputRef
    const placeholderText = isStart
      ? Array.isArray(placeholder)
        ? placeholder[0]
        : placeholder
      : placeholder[1]
    const input = (
      <input
        autoComplete="off"
        className={classNames('date-picker-input', { hover: hoverValue })}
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
        onChange={(e) => {
          handleDebouncedInput(e.target.value, type)
        }}
        onClick={() => setSelectingEnd(!isStart)}
        ref={inputRef}
      />
    )
    return previewDateOnHover && !disabled ? (
      <div className="date-picker-input-wrapper">
        {input}
        {hoverValue && (
          <input
            className="date-picker-input date-picker-input-preview"
            readOnly
            value={formatDateToString(hoverValue)}
          />
        )}
      </div>
    ) : (
      input
    )
  }

  const renderInputGroup = () => (
    <div className="date-picker-input-group">
      {renderInput('start')}
      {range && separator !== false && <div className="date-picker-separator" />}
      {range && renderInput('end')}
      {indicator &&
        (typeof indicator === 'boolean' ? (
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
        ) : (
          indicator
        ))}
      {cleaner &&
        (currentStartDate || currentEndDate) &&
        (typeof cleaner === 'boolean' ? (
          <div className="date-picker-cleaner" onClick={(e) => handleClear(e)} />
        ) : (
          typeof cleaner === 'object' && (
            // dist 以 cloneElement 注入 onClick（Legacy API，禁用）；改以 display: contents 容器承接事件
            <span style={{ display: 'contents' }} onClick={(e) => handleClear(e)}>
              {cleaner}
            </span>
          )
        ))}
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
        footer={footer || timepicker}
        footerContent={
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
                  handleStartDateChange(today)
                  if (range) handleEndDateChange(today)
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
                  handleStartDateChange(snapshotStart)
                  if (range) handleEndDateChange(snapshotEnd)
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
                onClick={() => {
                  setIsOpen(false)
                }}
              >
                {confirmButton}
              </CButton>
            )}
          </div>
        }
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
        {...rest}
        ref={ref}
      >
        <div className="date-picker-body">
          {ranges && (
            <div className="date-picker-ranges">
              {Object.keys(ranges).map((key, index) => (
                <CButton
                  key={index}
                  color={rangesButtonsColor}
                  onClick={() => {
                    handleStartDateChange(ranges[key][0])
                    handleEndDateChange(ranges[key][1])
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
            calendars={isMobile ? 1 : calendars}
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
            range={range}
            renderDayCell={renderDayCell}
            renderMonthCell={renderMonthCell}
            renderQuarterCell={renderQuarterCell}
            renderYearCell={renderYearCell}
            selectAdjacementDays={selectAdjacementDays}
            selectEndDate={selectingEnd}
            selectionType={selectionType}
            showAdjacementDays={showAdjacementDays}
            showWeekNumber={showWeekNumber}
            startDate={currentStartDate}
            weekdayFormat={weekdayFormat}
            weekNumbersLabel={weekNumbersLabel}
            yearFormat={yearFormat}
            onDateHover={(e) => handleHover(e)}
            onCalendarDateChange={(e) => setActiveCalendarDate(e)}
            onStartDateChange={(e) => handleStartDateChange(e)}
            onEndDateChange={(e) => handleEndDateChange(e)}
            onSelectEndChange={(e) => setSelectingEnd(e)}
            onViewChanged={onViewChanged}
          />
          {timepicker && (
            <div className="date-picker-timepickers">
              {(isMobile && range) || (range && calendars === 1) ? (
                <>
                  <CTimePicker
                    container="inline"
                    disabled={currentStartDate === null}
                    hours={hours}
                    locale={locale}
                    minutes={minutes}
                    onTimeChange={(_e, _t, date) =>
                      date && handleStartDateChange(date)
                    }
                    seconds={minutes && seconds}
                    time={currentStartDate && new Date(currentStartDate)}
                    variant="select"
                  />
                  <CTimePicker
                    container="inline"
                    disabled={currentEndDate === null}
                    hours={hours}
                    locale={locale}
                    minutes={minutes}
                    onTimeChange={(_e, _t, date) =>
                      date && handleEndDateChange(date)
                    }
                    seconds={minutes && seconds}
                    time={currentEndDate && new Date(currentEndDate)}
                    variant="select"
                  />
                </>
              ) : (
                Array.from({ length: calendars }).map((_, index) => (
                  <CTimePicker
                    key={index}
                    container="inline"
                    disabled={
                      index === 0
                        ? currentStartDate === null
                        : currentEndDate === null
                    }
                    hours={hours}
                    locale={locale}
                    minutes={minutes}
                    onTimeChange={(_e, _t, date) =>
                      index === 0
                        ? date && handleStartDateChange(date)
                        : date && handleEndDateChange(date)
                    }
                    seconds={minutes && seconds}
                    time={
                      index === 0
                        ? currentStartDate && new Date(currentStartDate)
                        : currentEndDate && new Date(currentEndDate)
                    }
                    variant="select"
                  />
                ))
              )}
            </div>
          )}
        </div>
      </CPicker>
    </CFormControlWrapper>
  )
}

CDateRangePicker.propTypes = {
  ...CCalendar.propTypes,
  ...CFormControlWrapper.propTypes,
  ...CPicker.propTypes,
  calendars: PropTypes.number,
  cancelButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  cancelButtonColor: CButton.propTypes?.color,
  cancelButtonSize: CButton.propTypes?.size,
  cancelButtonVariant: CButton.propTypes?.variant,
  className: PropTypes.string,
  cleaner: PropTypes.bool,
  closeOnSelect: PropTypes.bool,
  confirmButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  confirmButtonColor: CButton.propTypes?.color,
  confirmButtonSize: CButton.propTypes?.size,
  confirmButtonVariant: CButton.propTypes?.variant,
  hours: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.number.isRequired),
    PropTypes.func,
  ]),
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.any]),
  indicator: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  inputDateFormat: PropTypes.func,
  inputDateParse: PropTypes.func,
  inputOnChangeDelay: PropTypes.number,
  inputReadOnly: PropTypes.bool,
  minutes: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.arrayOf(PropTypes.number.isRequired),
    PropTypes.func,
  ]),
  name: PropTypes.oneOfType([PropTypes.string, PropTypes.any]),
  placeholder: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string.isRequired),
  ]),
  previewDateOnHover: PropTypes.bool,
  range: PropTypes.bool,
  ranges: PropTypes.object,
  rangesButtonsColor: CButton.propTypes?.color,
  rangesButtonsSize: CButton.propTypes?.size,
  rangesButtonsVariant: CButton.propTypes?.variant,
  required: PropTypes.bool,
  seconds: PropTypes.oneOfType([
    PropTypes.bool,
    PropTypes.arrayOf(PropTypes.number.isRequired),
    PropTypes.func,
  ]),
  separator: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  size: PropTypes.oneOf(['sm', 'lg']),
  timepicker: PropTypes.bool,
  todayButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  todayButtonColor: CButton.propTypes?.color,
  todayButtonSize: CButton.propTypes?.size,
  todayButtonVariant: CButton.propTypes?.variant,
}

CDateRangePicker.displayName = 'CDateRangePicker'

export { CDateRangePicker as DateRangePicker }
export default CDateRangePicker
