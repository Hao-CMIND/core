import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

// ---------------------------------------------------------------------------
// 日期工具函式（對應 dist CCalendar chunk 內的模組級函式；僅匯出 dist 實際匯出的符號）
// ---------------------------------------------------------------------------

const DEFAULT_TIME_OPTIONS = {
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
}

export const getTimeFormatOptions = (minutes, seconds) => ({
  hour: 'numeric',
  ...(minutes ? { minute: 'numeric' } : {}),
  ...(minutes && seconds ? { second: 'numeric' } : {}),
})

// 該年第 1 週的週一
const getFirstWeekMonday = (year) => {
  const jan4 = new Date(year, 0, 4)
  const day = jan4.getDay()
  const offset = day === 0 ? 6 : day - 1
  const monday = new Date(jan4)
  monday.setDate(jan4.getDate() - offset)
  return monday
}

const convertWeekToDate = (year, week) => {
  const monday = getFirstWeekMonday(year)
  const target = new Date(monday)
  target.setDate(monday.getDate() + (week - 1) * 7)
  return target
}

const getMonthIndex = (date) => date.getFullYear() * 12 + date.getMonth()

const getQuarterIndex = (date) => {
  const quarter = Math.floor(date.getMonth() / 3)
  return date.getFullYear() * 4 + quarter
}

const isOutOfRange = (value, min, max) =>
  (min !== null && value < min) || (max !== null && value > max)

const removeTimeFromDate = (date) => {
  const result = new Date(date)
  result.setHours(0, 0, 0, 0)
  return result
}

const setTimeFromDate = (target, source) => {
  if (target === null) return null
  if (!(source instanceof Date)) return target
  const result = new Date(target)
  result.setHours(
    source.getHours(),
    source.getMinutes(),
    source.getSeconds(),
    source.getMilliseconds()
  )
  return result
}

const parseYearSmart = (value) => {
  let year = Number.parseInt(value, 10)
  if (year < 100) {
    const currentYear = new Date().getFullYear()
    year = Math.floor(currentYear / 100) * 100 + year
    if (year > currentYear + 50) year -= 100
  }
  return year
}

const createDateFromYear = ({ year }) => new Date(parseYearSmart(year), 0, 1)

const isSameDateAs = (date, other) =>
  date instanceof Date && other instanceof Date
    ? date.getDate() === other.getDate() &&
      date.getMonth() === other.getMonth() &&
      date.getFullYear() === other.getFullYear()
    : date === null && other === null

const isToday = (date) => isSameDateAs(date, new Date())

const isDateInRange = (date, start, end) => {
  const target = removeTimeFromDate(date)
  const from = start ? removeTimeFromDate(start) : null
  const to = end ? removeTimeFromDate(end) : null
  return Boolean(from && to && from <= target && target <= to)
}

const isDateSelected = (date, start, end) =>
  Boolean(
    (start !== null && isSameDateAs(start, date)) ||
      (end !== null && isSameDateAs(end, date))
  )

export const isDateDisabled = (date, min, max, disabledDates) => {
  if ((min && date < min) || (max && date > max)) return true
  if (disabledDates === undefined) return false
  if (typeof disabledDates === 'function') return disabledDates(date)
  if (disabledDates instanceof Date && isSameDateAs(date, disabledDates)) {
    return true
  }
  if (Array.isArray(disabledDates) && disabledDates) {
    for (const item of disabledDates) {
      if (
        (typeof item === 'function' && item(date)) ||
        (Array.isArray(item) && isDateInRange(date, item[0], item[1])) ||
        (item instanceof Date && isSameDateAs(date, item))
      ) {
        return true
      }
    }
  }
  return false
}

// 區間內每一天皆為停用日期
const isAllDisabledInRange = (start, end, min, max, disabledDates) => {
  const from = min ? Math.max(start.getTime(), min.getTime()) : start.getTime()
  const to = max ? Math.min(end.getTime(), max.getTime()) : end.getTime()
  for (const d = new Date(from); d.getTime() <= to; d.setDate(d.getDate() + 1)) {
    if (!isDateDisabled(d, min, max, disabledDates)) return false
  }
  return true
}

// 起訖之間是否存在停用日期
const isDisableDateInRange = (startDate, endDate, disabledDates) => {
  if (startDate && endDate) {
    const date = new Date(startDate)
    let result = false
    while (date < endDate) {
      date.setDate(date.getDate() + 1)
      if (isDateDisabled(date, null, null, disabledDates)) {
        result = true
        break
      }
    }
    return result
  }
  return false
}

const isMonthDisabled = (date, min, max, disabledDates) => {
  if (
    isOutOfRange(
      getMonthIndex(date),
      min ? getMonthIndex(min) : null,
      max ? getMonthIndex(max) : null
    )
  ) {
    return true
  }
  if (disabledDates === undefined) return false
  const year = date.getFullYear()
  const month = date.getMonth()
  return isAllDisabledInRange(
    new Date(year, month, 1),
    new Date(year, month + 1, 0),
    min,
    max,
    disabledDates
  )
}

const isMonthSelected = (date, start, end) => {
  const year = date.getFullYear()
  const month = date.getMonth()
  return (
    (start !== null &&
      year === start.getFullYear() &&
      month === start.getMonth()) ||
    (end !== null && year === end.getFullYear() && month === end.getMonth())
  )
}

const isMonthInRange = (date, start, end) => {
  const from = start ? getMonthIndex(start) : null
  const to = end ? getMonthIndex(end) : null
  const target = getMonthIndex(date)
  return Boolean(from && to && from <= target && target <= to)
}

const isQuarterDisabled = (date, min, max, disabledDates) => {
  if (
    isOutOfRange(
      getQuarterIndex(date),
      min ? getQuarterIndex(min) : null,
      max ? getQuarterIndex(max) : null
    )
  ) {
    return true
  }
  if (disabledDates === undefined) return false
  const year = date.getFullYear()
  const month = Math.floor(date.getMonth() / 3) * 3
  return isAllDisabledInRange(
    new Date(year, month, 1),
    new Date(year, month + 3, 0),
    min,
    max,
    disabledDates
  )
}

const isQuarterSelected = (date, start, end) => {
  const year = date.getFullYear()
  const quarter = Math.floor(date.getMonth() / 3)
  if (start !== null) {
    const startYear = start.getFullYear()
    const startQuarter = Math.floor(start.getMonth() / 3)
    if (year === startYear && quarter === startQuarter) return true
  }
  if (end !== null) {
    const endYear = end.getFullYear()
    const endQuarter = Math.floor(end.getMonth() / 3)
    if (year === endYear && quarter === endQuarter) return true
  }
  return false
}

const isQuarterInRange = (date, start, end) => {
  const from = start ? getQuarterIndex(start) : null
  const to = end ? getQuarterIndex(end) : null
  const target = getQuarterIndex(date)
  return Boolean(from && to && from <= target && target <= to)
}

const isYearDisabled = (date, min, max, disabledDates) => {
  const year = date.getFullYear()
  return isOutOfRange(
    year,
    min ? min.getFullYear() : null,
    max ? max.getFullYear() : null
  )
    ? true
    : disabledDates !== undefined &&
        isAllDisabledInRange(
          new Date(year, 0, 1),
          new Date(year, 11, 31),
          min,
          max,
          disabledDates
        )
}

const isYearSelected = (date, start, end) => {
  const year = date.getFullYear()
  return (
    (start !== null && year === start.getFullYear()) ||
    (end !== null && year === end.getFullYear())
  )
}

const isYearInRange = (date, start, end) => {
  const year = date.getFullYear()
  const from = start ? start.getFullYear() : null
  const to = end ? end.getFullYear() : null
  return Boolean(from && to && from <= year && year <= to)
}

const getISOWeekNumberAndYear = (date) => {
  const target = new Date(date)
  target.setHours(0, 0, 0, 0)
  target.setDate(target.getDate() + 3 - ((target.getDay() + 6) % 7))
  const firstThursday = new Date(target)
  firstThursday.setMonth(0, 4)
  return {
    weekNumber:
      1 + Math.round((target.getTime() - firstThursday.getTime()) / 6048e5),
    year: target.getFullYear(),
  }
}

const parseDateString = (value) => {
  const date = new Date(Date.parse(value))
  return Number.isNaN(date.getTime()) ? null : date
}

const parseWeekString = (value) => {
  for (const regex of [
    /^(\d{4})-W(\d{1,2})$/,
    /^(\d{4})W(\d{1,2})$/,
    /^(\d{4})\s+W(\d{1,2})$/,
  ]) {
    const match = value.trim().match(regex)
    if (match) {
      return convertWeekToDate(
        parseYearSmart(match[1]),
        Number.parseInt(match[2], 10)
      )
    }
  }
  const [year, week] = value.split(/[Ww]/)
  return convertWeekToDate(parseYearSmart(year), Number.parseInt(week, 10))
}

const parseQuarterString = (value) => {
  for (const regex of [
    /^(\d{4})-Q(\d{1})$/,
    /^(\d{4})Q(\d{1})$/,
    /^(\d{4})\s+Q(\d{1})$/,
  ]) {
    const match = value.trim().match(regex)
    if (match) {
      const year = parseYearSmart(match[1])
      const quarter = Number.parseInt(match[2], 10)
      if (quarter >= 1 && quarter <= 4) {
        return new Date(year, (quarter - 1) * 3, 1)
      }
    }
  }
  return null
}

const parseMonthString = (value) => {
  for (const regex of [
    /^(\d{2,4})[-/.\s](\d{1,2})$/,
    /^(\d{1,2})[-/.\s](\d{2,4})$/,
  ]) {
    const match = value.trim().match(regex)
    if (match) {
      const first = match[1]
      const second = match[2]
      const firstNumber = Number.parseInt(first, 10)
      const secondNumber = Number.parseInt(second, 10)
      let year
      let month
      if (first.length >= 3 || firstNumber >= 100) {
        year = parseYearSmart(first)
        month = secondNumber - 1
      } else if (second.length >= 3 || secondNumber >= 100) {
        year = parseYearSmart(second)
        month = firstNumber - 1
      } else if (
        secondNumber >= 1 &&
        secondNumber <= 12 &&
        (firstNumber > 12 || firstNumber < 1)
      ) {
        year = parseYearSmart(first)
        month = secondNumber - 1
      } else {
        year = parseYearSmart(second)
        month = firstNumber - 1
      }
      if (month >= 0 && month <= 11) {
        return new Date(year, month, 1)
      }
    }
  }
  return null
}

const parseYearString = (value) => {
  const text = String(value)
  const match = text.trim().match(/^(\d{2,4})$/)
  return match ? createDateFromYear({ year: match[1] }) : parseDateString(text)
}

// 以 locale 產生日期格式範本（含常見分隔符變體），供字串解析比對
const getLocaleDateFormats = (locale, includeTime, timeOptions) => {
  const sample = new Date(2013, 11, 31, 17, 19, 22)
  const dateOptions = { year: 'numeric', month: 'numeric', day: 'numeric' }
  const options = includeTime ? { ...dateOptions, ...timeOptions } : dateOptions
  const formats = []
  try {
    formats.push(sample.toLocaleString(locale, options))
  } catch {
    formats.push(sample.toLocaleString('en-US', options))
  }
  const separators = ['/', '-', '.', ' ']
  const base = formats[0]
  let separator = '/'
  if (base.includes('/')) separator = '/'
  else if (base.includes('-')) separator = '-'
  else if (base.includes('.')) separator = '.'
  for (const next of separators) {
    if (next !== separator) {
      const escaped = separator.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')
      formats.push(base.replaceAll(new RegExp(escaped, 'g'), next))
    }
  }
  return formats
}

const buildFormatPattern = (format, includeTime) => {
  let pattern = format.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')
  pattern = pattern
    .replace('2013', '(?<year>\\d{2,4})')
    .replace('12', '(?<month>\\d{1,2})')
    .replace('31', '(?<day>\\d{1,2})')
  if (includeTime) {
    pattern = pattern
      .replaceAll(/17|5/g, '(?<hour>\\d{1,2})')
      .replace('19', '(?<minute>\\d{1,2})')
      .replace('22', '(?<second>\\d{1,2})')
      .replaceAll(/AM|PM/gi, '(?<ampm>[APap][Mm])')
  }
  return pattern
}

const matchDateFormats = (value, formats, includeTime) => {
  for (const format of formats) {
    const pattern = buildFormatPattern(format, includeTime)
    const regex = new RegExp(`^${pattern}$`)
    const match = value.trim().match(regex)
    if (match?.groups) return match.groups
  }
  return null
}

const convertTo24Hour = (hour, ampm) => {
  const value = Number.parseInt(hour, 10)
  if (!ampm) return value
  const isPm = ampm.toLowerCase() === 'pm'
  return isPm && value !== 12 ? value + 12 : !isPm && value === 12 ? 0 : value
}

const isValidTime = (hour, minute, second) =>
  hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59 && second >= 0 && second <= 59

const isValidMonthDay = (month, day) => {
  const monthIndex = Number.parseInt(month, 10) - 1
  const dayNumber = Number.parseInt(day, 10)
  return monthIndex >= 0 && monthIndex <= 11 && dayNumber >= 1 && dayNumber <= 31
}

const createDateTimeFromGroups = (groups) => {
  const { year, month, day, hour, minute, second, ampm } = groups
  const y = parseYearSmart(year)
  const m = Number.parseInt(month, 10) - 1
  const d = Number.parseInt(day, 10)
  const h = convertTo24Hour(hour, ampm)
  const min = Number.parseInt(minute ?? '0', 10) || 0
  const s = Number.parseInt(second ?? '0', 10) || 0
  return isValidTime(h, min, s) ? new Date(y, m, d, h, min, s) : null
}

const createDateFromGroups = (groups) => {
  const { year, month, day } = groups
  if (!isValidMonthDay(month, day)) return null
  return new Date(
    parseYearSmart(year),
    Number.parseInt(month, 10) - 1,
    Number.parseInt(day, 10)
  )
}

const getFormatPartCount = (formats) =>
  formats.length === 0
    ? 3
    : formats[0].split(/[-/.\s:]+/).filter((part) => part.length > 0).length

const parseLocaleDateString = (value, locale, includeTime, timeOptions) => {
  const formats = getLocaleDateFormats(locale, includeTime, timeOptions)
  const groups = matchDateFormats(value, formats, includeTime)
  if (!groups) {
    const text = value.trim()
    const hasSeparator = /[-/.:]/.test(text)
    const parts = text.split(/[-/.\s:]+/).filter((part) => part.length > 0)
    const expected = getFormatPartCount(formats)
    const isComplete = parts.length >= expected
    return hasSeparator && isComplete ? parseDateString(value) : null
  }
  if ('year' in groups && 'month' in groups && 'day' in groups) {
    const { month, day } = groups
    if (!isValidMonthDay(month, day)) return null
  } else {
    return null
  }
  return includeTime
    ? createDateTimeFromGroups(groups)
    : createDateFromGroups(groups)
}

// 對應 dist convertToDateObject：依 selectionType 將值轉為 Date
export const parseDateStringOrDate = (
  value,
  selectionType,
  locale = 'en-US',
  includeTime = false,
  timeOptions = DEFAULT_TIME_OPTIONS
) => {
  if (value === null) return null
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value
  }
  switch (selectionType) {
    case 'week':
      return parseWeekString(value)
    case 'month':
      return parseMonthString(value)
    case 'quarter':
      return parseQuarterString(value)
    case 'year':
      return parseYearString(value)
    default:
      return parseLocaleDateString(value, locale, includeTime, timeOptions)
  }
}

// 對應 dist getLocalDateFromString：字串（含 locale）轉 Date
export const parseDate = (
  value,
  locale = 'en-US',
  includeTime = false,
  selectionType = 'day',
  timeOptions = DEFAULT_TIME_OPTIONS
) =>
  !value || typeof value !== 'string'
    ? null
    : parseDateStringOrDate(
        value,
        selectionType,
        locale,
        includeTime,
        timeOptions
      )

// 對應 dist getDateBySelectionType：Date 轉為 selectionType 對應的字串
export const formatDateValue = (date, selectionType) => {
  if (date === null) return null
  if (selectionType === 'week') {
    const { year, weekNumber } = getISOWeekNumberAndYear(date)
    return `${year}W${weekNumber.toString().padStart(2, '0')}`
  }
  if (selectionType === 'month') {
    const month = `0${date.getMonth() + 1}`.slice(-2)
    return `${date.getFullYear()}-${month}`
  }
  if (selectionType === 'quarter') {
    const quarter = Math.floor(date.getMonth() / 3) + 1
    return `${date.getFullYear()}Q${quarter}`
  }
  return selectionType === 'year' ? `${date.getFullYear()}` : date
}

const clampDate = (date, min, max) =>
  min && date < min ? new Date(min) : max && date > max ? new Date(max) : date

const createGroupsInArray = (arr, numberOfGroups) => {
  const size = Math.ceil(arr.length / numberOfGroups)
  return Array.from({ length: numberOfGroups })
    .fill('')
    .map((_, index) => arr.slice(index * size, (index + 1) * size))
}

const getCalendarDate = (calendarDate, order, view) =>
  order !== 0 && view === 'days'
    ? new Date(calendarDate.getFullYear(), calendarDate.getMonth() + order, 1)
    : order !== 0 && (view === 'months' || view === 'quarters')
      ? new Date(calendarDate.getFullYear() + order, calendarDate.getMonth(), 1)
      : order !== 0 && view === 'years'
        ? new Date(
            calendarDate.getFullYear() + 12 * order,
            calendarDate.getMonth(),
            1
          )
        : calendarDate

const getMonthsNames = (locale, format = 'short') =>
  Array.from({ length: 12 }, (_, index) =>
    new Date(2000, index, 1).toLocaleString(locale, { month: format })
  )

const getSelectableDates = (
  element,
  selector = 'tr[tabindex="0"], td[tabindex="0"]'
) => [...Element.prototype.querySelectorAll.call(element, selector)]

const getYears = (year, range = 6) =>
  Array.from({ length: range * 2 }, (_, index) => year - range + index)

const getLeadingDays = (year, month, firstDayOfWeek) => {
  const result = []
  const first = new Date(year, month)
  const y = first.getFullYear()
  const m = first.getMonth()
  let count = 6 - (6 - new Date(y, m, 1).getDay()) - firstDayOfWeek
  if (firstDayOfWeek) count = count < 0 ? 7 + count : count
  for (let i = count * -1; i < 0; i++) {
    result.push({ date: new Date(y, m, i + 1), month: 'previous' })
  }
  return result
}

const getCurrentDays = (year, month) => {
  const result = []
  const total = new Date(year, month + 1, 0).getDate()
  for (let i = 1; i <= total; i++) {
    result.push({ date: new Date(year, month, i), month: 'current' })
  }
  return result
}

const getTrailingDays = (year, month, leading, current) => {
  const result = []
  const total = 42 - (leading.length + current.length)
  for (let i = 1; i <= total; i++) {
    result.push({ date: new Date(year, month + 1, i), month: 'next' })
  }
  return result
}

const getMonthDetails = (year, month, firstDayOfWeek) => {
  const leading = getLeadingDays(year, month, firstDayOfWeek)
  const current = getCurrentDays(year, month)
  const trailing = getTrailingDays(year, month, leading, current)
  const all = [...leading, ...current, ...trailing]
  const weeks = []
  all.forEach((day, index) => {
    if (index % 7 === 0 || weeks.length === 0) {
      weeks.push({ week: { number: 0, year: 0 }, days: [] })
    }
    if ((index + 1) % 7 === 0) {
      const { weekNumber, year: weekYear } = getISOWeekNumberAndYear(day.date)
      const lastWeek = weeks.at(-1)
      if (lastWeek) lastWeek.week = { number: weekNumber, year: weekYear }
    }
    const lastWeek = weeks.at(-1)
    if (lastWeek) lastWeek.days.push(day)
  })
  return weeks
}

// ---------------------------------------------------------------------------
// CCalendarNavigation
// ---------------------------------------------------------------------------

const CCalendarNavigation = ({
  ariaNavNextMonthLabel,
  ariaNavNextYearLabel,
  ariaNavPrevMonthLabel,
  ariaNavPrevYearLabel,
  calendarDate,
  locale,
  navigation,
  navNextDoubleIcon,
  navNextIcon,
  navPrevDoubleIcon,
  navPrevIcon,
  navYearFirst,
  onMonthClick,
  onNavigationClick,
  onYearClick,
  view,
  ref,
}) => (
  <div className="calendar-nav" ref={ref}>
    {navigation && (
      <div className="calendar-nav-prev">
        <button
          type="button"
          className="calendar-nav-btn"
          aria-label={ariaNavPrevYearLabel}
          onClick={() => onNavigationClick('prev', true)}
        >
          {navPrevDoubleIcon ?? (
            <span className="calendar-nav-icon calendar-nav-icon-double-prev" />
          )}
        </button>
        {view === 'days' && (
          <button
            type="button"
            className="calendar-nav-btn"
            aria-label={ariaNavPrevMonthLabel}
            onClick={() => onNavigationClick('prev')}
          >
            {navPrevIcon ?? (
              <span className="calendar-nav-icon calendar-nav-icon-prev" />
            )}
          </button>
        )}
      </div>
    )}
    <div
      className="calendar-nav-date"
      aria-live="polite"
      {...(navYearFirst && {
        style: { display: 'flex', justifyContent: 'center' },
      })}
    >
      {view === 'days' && (
        <button
          type="button"
          className="calendar-nav-btn"
          onClick={() => navigation && onMonthClick()}
        >
          {calendarDate && calendarDate.toLocaleDateString(locale, { month: 'long' })}
        </button>
      )}
      <button
        type="button"
        className="calendar-nav-btn"
        onClick={() => navigation && onYearClick()}
        {...(navYearFirst && { style: { order: '-1' } })}
      >
        {calendarDate && calendarDate.toLocaleDateString(locale, { year: 'numeric' })}
      </button>
    </div>
    {navigation && (
      <div className="calendar-nav-next">
        {view === 'days' && (
          <button
            type="button"
            className="calendar-nav-btn"
            aria-label={ariaNavNextMonthLabel}
            onClick={() => onNavigationClick('next')}
          >
            {navNextIcon ?? (
              <span className="calendar-nav-icon calendar-nav-icon-next" />
            )}
          </button>
        )}
        <button
          type="button"
          className="calendar-nav-btn"
          aria-label={ariaNavNextYearLabel}
          onClick={() => onNavigationClick('next', true)}
        >
          {navNextDoubleIcon ?? (
            <span className="calendar-nav-icon calendar-nav-icon-double-next" />
          )}
        </button>
      </div>
    )}
  </div>
)

CCalendarNavigation.displayName = 'CCalendarNavigation'

// ---------------------------------------------------------------------------
// CCalendarPanel
// ---------------------------------------------------------------------------

const CCalendarPanel = ({
  calendarDate,
  dayFormat,
  disabledDates,
  endDate,
  firstDayOfWeek,
  hoverDate,
  locale,
  maxDate,
  minDate,
  monthFormat,
  onCalendarClick,
  onCalendarKeyDown,
  onCalendarMouseEnter,
  onCalendarMouseLeave,
  renderDayCell,
  renderMonthCell,
  renderQuarterCell,
  renderYearCell,
  selectAdjacementDays,
  selectEndDate,
  selectionType,
  showWeekNumber,
  showAdjacementDays,
  startDate,
  view,
  weekdayFormat,
  weekNumbersLabel,
  yearFormat,
  ref,
}) => {
  const [monthsMatrix, setMonthsMatrix] = useState([])

  useEffect(() => {
    setMonthsMatrix(createGroupsInArray(getMonthsNames(locale, monthFormat), 4))
  }, [])

  const weeks = getMonthDetails(
    calendarDate.getFullYear(),
    calendarDate.getMonth(),
    firstDayOfWeek
  )
  const yearsMatrix = createGroupsInArray(getYears(calendarDate.getFullYear()), 4)
  const weekdays = weeks[0].days

  const cellHandlers = (date) => ({
    onBlur: () => onCalendarMouseLeave(),
    onClick: () => onCalendarClick(date),
    onFocus: () => onCalendarMouseEnter(date),
    onKeyDown: (event) => onCalendarKeyDown(event, date),
    onMouseEnter: () => onCalendarMouseEnter(date),
    onMouseLeave: () => onCalendarMouseLeave(),
  })

  return (
    <table ref={ref}>
      {view === 'days' && (
        <thead>
          <tr>
            {showWeekNumber && (
              <th className="calendar-cell">
                <div className="calendar-header-cell-inner">{weekNumbersLabel}</div>
              </th>
            )}
            {weekdays.map(({ date }, index) => (
              <th
                key={index}
                className="calendar-cell"
                abbr={date.toLocaleDateString(locale, { weekday: 'long' })}
              >
                <div className="calendar-header-cell-inner">
                  {typeof weekdayFormat === 'function'
                    ? weekdayFormat(date)
                    : typeof weekdayFormat === 'string'
                      ? date.toLocaleDateString(locale, { weekday: weekdayFormat })
                      : date
                          .toLocaleDateString(locale, { weekday: 'long' })
                          .slice(0, weekdayFormat)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {view === 'days' &&
          weeks.map(({ week, days }, weekIndex) => {
            const { date: weekDate } = days[0]
            const weekDisabled = isDateDisabled(
              weekDate,
              minDate,
              maxDate,
              disabledDates
            )
            const weekSelected = isDateSelected(weekDate, startDate, endDate)
            return (
              <tr
                key={weekIndex}
                className={classNames(
                  'calendar-row',
                  selectionType === 'week' && {
                    disabled: weekDisabled,
                    range:
                      selectionType === 'week' &&
                      isDateInRange(weekDate, startDate, endDate),
                    'range-hover':
                      selectionType === 'week' && hoverDate && selectEndDate
                        ? isDateInRange(weekDate, startDate, hoverDate)
                        : isDateInRange(weekDate, hoverDate, endDate),
                    selected: weekSelected,
                  }
                )}
                {...(selectionType === 'week' &&
                  weekSelected && { 'aria-selected': true })}
                {...(selectionType === 'week' &&
                  !weekDisabled &&
                  cellHandlers(weekDate))}
              >
                {showWeekNumber && (
                  <th className="calendar-cell-week-number">{week.number}</th>
                )}
                {days.map(({ date, month }, dayIndex) => {
                  const disabled = isDateDisabled(
                    date,
                    minDate,
                    maxDate,
                    disabledDates
                  )
                  const selected = isDateSelected(date, startDate, endDate)
                  return month === 'current' || showAdjacementDays ? (
                    <td
                      key={dayIndex}
                      className={classNames('calendar-cell', {
                        ...(selectionType === 'day' && {
                          clickable: month !== 'current' && selectAdjacementDays,
                          disabled,
                          'range-hover':
                            month === 'current' &&
                            (hoverDate && selectEndDate
                              ? isDateInRange(date, startDate, hoverDate)
                              : isDateInRange(date, hoverDate, endDate)),
                          range:
                            month === 'current' &&
                            isDateInRange(date, startDate, endDate),
                          selected,
                        }),
                        [month]: true,
                        today: month === 'current' && isToday(date),
                      })}
                      tabIndex={
                        selectionType === 'day' &&
                        (month === 'current' || selectAdjacementDays) &&
                        !disabled
                          ? 0
                          : -1
                      }
                      title={date.toLocaleDateString(locale)}
                      aria-label={date.toLocaleDateString(locale)}
                      {...(month === 'current' &&
                        isToday(date) && { 'aria-current': 'date' })}
                      {...(selected && { 'aria-selected': true })}
                      {...(selectionType === 'day' &&
                        (month === 'current' || selectAdjacementDays) &&
                        cellHandlers(date))}
                      {...(month !== 'current' &&
                        !selectAdjacementDays && {
                          onMouseEnter: () => onCalendarMouseLeave(),
                        })}
                    >
                      <div className="calendar-cell-inner">
                        {renderDayCell
                          ? renderDayCell(date, {
                              isDisabled: disabled,
                              isInCurrentMonth: month === 'current',
                              isInRange: isDateInRange(date, startDate, endDate),
                              isSelected: selected,
                              isToday: isToday(date),
                            })
                          : typeof dayFormat === 'function'
                            ? dayFormat(date)
                            : date.toLocaleDateString(locale, { day: dayFormat })}
                      </div>
                    </td>
                  ) : (
                    <td key={dayIndex} />
                  )
                })}
              </tr>
            )
          })}
        {view === 'months' &&
          monthsMatrix.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((name, colIndex) => {
                const monthIndex = rowIndex * 3 + colIndex
                const date = new Date(calendarDate.getFullYear(), monthIndex, 1)
                const disabled = isMonthDisabled(date, minDate, maxDate, disabledDates)
                const selected = isMonthSelected(date, startDate, endDate)
                return (
                  <td
                    key={colIndex}
                    className={classNames('calendar-cell', {
                      disabled,
                      selected,
                      'range-hover':
                        selectionType === 'month' &&
                        (hoverDate && selectEndDate
                          ? isMonthInRange(date, startDate, hoverDate)
                          : isMonthInRange(date, hoverDate, endDate)),
                      range: isMonthInRange(date, startDate, endDate),
                    })}
                    tabIndex={disabled ? -1 : 0}
                    {...(selected && { 'aria-selected': true })}
                    {...(!disabled && cellHandlers(date))}
                  >
                    <div className="calendar-cell-inner">
                      {renderMonthCell
                        ? renderMonthCell(date, {
                            isDisabled: disabled,
                            isInRange: isMonthInRange(date, startDate, endDate),
                            isSelected: selected,
                          })
                        : name}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
        {view === 'quarters' && (
          <tr>
            {Array.from({ length: 4 }, (_, index) => {
              const date = new Date(calendarDate.getFullYear(), index * 3, 1)
              const disabled = isQuarterDisabled(date, minDate, maxDate, disabledDates)
              const selected = isQuarterSelected(date, startDate, endDate)
              return (
                <td
                  key={index}
                  className={classNames('calendar-cell quarters', {
                    disabled,
                    selected,
                    'range-hover':
                      selectionType === 'quarter' &&
                      (hoverDate && selectEndDate
                        ? isQuarterInRange(date, startDate, hoverDate)
                        : isQuarterInRange(date, hoverDate, endDate)),
                    range: isQuarterInRange(date, startDate, endDate),
                  })}
                  tabIndex={disabled ? -1 : 0}
                  {...(selected && { 'aria-selected': true })}
                  {...(!disabled && cellHandlers(date))}
                >
                  <div className="calendar-cell-inner">
                    {renderQuarterCell
                      ? renderQuarterCell(date, {
                          isDisabled: disabled,
                          isInRange: isQuarterInRange(date, startDate, endDate),
                          isSelected: selected,
                        })
                      : `Q${index + 1}`}
                  </div>
                </td>
              )
            })}
          </tr>
        )}
        {view === 'years' &&
          yearsMatrix.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((year, colIndex) => {
                const date = new Date(year, 0, 1)
                const disabled = isYearDisabled(date, minDate, maxDate, disabledDates)
                const selected = isYearSelected(date, startDate, endDate)
                return (
                  <td
                    key={colIndex}
                    className={classNames('calendar-cell year', {
                      disabled,
                      selected,
                      'range-hover':
                        selectionType === 'year' &&
                        (hoverDate && selectEndDate
                          ? isYearInRange(date, startDate, hoverDate)
                          : isYearInRange(date, hoverDate, endDate)),
                      range: isYearInRange(date, startDate, endDate),
                    })}
                    tabIndex={disabled ? -1 : 0}
                    {...(selected && { 'aria-selected': true })}
                    {...(!disabled && cellHandlers(date))}
                  >
                    <div className="calendar-cell-inner">
                      {renderYearCell
                        ? renderYearCell(date, {
                            isDisabled: disabled,
                            isInRange: isYearInRange(date, startDate, endDate),
                            isSelected: selected,
                          })
                        : date.toLocaleDateString(locale, { year: yearFormat })}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
      </tbody>
    </table>
  )
}

CCalendarPanel.displayName = 'CCalendarPanel'

// ---------------------------------------------------------------------------
// CCalendar
// ---------------------------------------------------------------------------

/**
 * CCalendar component.
 * Source: vanilla/react_dist/components/CCalendar.-g2DB1jy.js
 */
export const CCalendar = ({
  ariaNavNextMonthLabel = 'Next month',
  ariaNavNextYearLabel = 'Next year',
  ariaNavPrevMonthLabel = 'Previous month',
  ariaNavPrevYearLabel = 'Previous year',
  startDate,
  endDate,
  calendarDate = startDate || endDate || null,
  calendars = 1,
  className,
  dayFormat = 'numeric',
  disabledDates,
  firstDayOfWeek = 1,
  locale = 'default',
  maxDate,
  minDate,
  monthFormat = 'short',
  navigation = true,
  navNextIcon,
  navNextDoubleIcon,
  navPrevIcon,
  navPrevDoubleIcon,
  navYearFirst,
  range,
  renderDayCell,
  renderMonthCell,
  renderQuarterCell,
  renderYearCell,
  selectAdjacementDays = false,
  selectEndDate,
  selectionType = 'day',
  showAdjacementDays = true,
  showWeekNumber = false,
  weekdayFormat = 2,
  weekNumbersLabel,
  yearFormat = 'numeric',
  onCalendarDateChange,
  onDateHover,
  onEndDateChange,
  onStartDateChange,
  onSelectEndChange,
  onViewChanged,
  ref,
}) => {
  const rootRef = useRef(null)
  const forkedRef = useForkedRef(ref, rootRef)
  const [activeDate, setActiveDate] = useState(null)

  const getDefaultDate = () =>
    clampDate(
      new Date(),
      minDate ? parseDateStringOrDate(minDate, selectionType) : null,
      maxDate ? parseDateStringOrDate(maxDate, selectionType) : null
    )

  const [startState, setStartState] = useState(
    startDate ? parseDateStringOrDate(startDate, selectionType) : null
  )
  const [endState, setEndState] = useState(
    endDate ? parseDateStringOrDate(endDate, selectionType) : null
  )
  const [hoverDate, setHoverDate] = useState(null)
  const [maxState, setMaxState] = useState(
    maxDate ? parseDateStringOrDate(maxDate, selectionType) : null
  )
  const [minState, setMinState] = useState(
    minDate ? parseDateStringOrDate(minDate, selectionType) : null
  )
  const [selectEndState, setSelectEndState] = useState(selectEndDate)
  const [view, setViewState] = useState('days')
  const [focusIndex, setFocusIndex] = useState()

  const setView = (nextView) => {
    setViewState(nextView)
    onViewChanged?.(nextView)
  }

  useEffect(() => {
    setView(
      {
        day: 'days',
        week: 'days',
        month: 'months',
        quarter: 'quarters',
        year: 'years',
      }[selectionType] || 'days'
    )
  }, [selectionType])

  useEffect(() => {
    if (calendarDate === null) {
      setActiveDate(getDefaultDate())
      return
    }
    if (calendarDate) {
      const next = parseDateStringOrDate(calendarDate, selectionType)
      if (!isSameDateAs(activeDate, next)) setActiveDate(next)
    }
  }, [calendarDate])

  useEffect(() => {
    const next = startDate ? parseDateStringOrDate(startDate, selectionType) : null
    if (next?.getTime() !== startState?.getTime()) setStartState(next)
  }, [startDate])

  useEffect(() => {
    const next = endDate ? parseDateStringOrDate(endDate, selectionType) : null
    if (next?.getTime() !== endState?.getTime()) setEndState(next)
  }, [endDate])

  useEffect(() => {
    setMaxState(maxDate ? parseDateStringOrDate(maxDate, selectionType) : null)
  }, [maxDate])

  useEffect(() => {
    setMinState(minDate ? parseDateStringOrDate(minDate, selectionType) : null)
  }, [minDate])

  useEffect(() => {
    setSelectEndState(selectEndDate)
  }, [selectEndDate])

  useEffect(() => {
    if (typeof focusIndex === 'number') {
      getSelectableDates(rootRef.current)[focusIndex]?.focus()
      setFocusIndex(undefined)
    }
  }, [view])

  const updateCalendarDate = (years, months = 0, month) => {
    if (activeDate === null) return
    const year = activeDate.getFullYear()
    const currentMonth = activeDate.getMonth()
    const next = new Date(year, currentMonth, 1)
    if (years) next.setFullYear(next.getFullYear() + years)
    if (months) next.setMonth(next.getMonth() + months)
    if (typeof month === 'number') next.setMonth(month)
    setActiveDate(next)
    onCalendarDateChange?.(next, view)
  }

  const handleStartDateChange = (value) => {
    let next = value ? parseDateStringOrDate(value, selectionType) : null
    next &&= setTimeFromDate(next, startState)
    setStartState(next)
    onStartDateChange?.(formatDateValue(next, selectionType))
  }

  const handleEndDateChange = (value) => {
    let next = value ? parseDateStringOrDate(value, selectionType) : null
    next &&= setTimeFromDate(next, endState)
    setEndState(next)
    onEndDateChange?.(formatDateValue(next, selectionType))
  }

  const handleSelectEndChange = (value) => {
    setSelectEndState(value)
    onSelectEndChange?.(value)
  }

  const handleCalendarClick = (date, order) => {
    const clicked = new Date(date)
    if (view === 'days') {
      setActiveDate(
        order ? new Date(clicked.setMonth(clicked.getMonth() - order)) : clicked
      )
    }
    if (view === 'months' && selectionType !== 'month') {
      setActiveDate(
        order ? new Date(clicked.setMonth(clicked.getMonth() - order)) : clicked
      )
      setView('days')
      onCalendarDateChange?.(clicked, 'days')
      return
    }
    if (view === 'years' && selectionType !== 'year') {
      setActiveDate(
        order
          ? new Date(clicked.setFullYear(clicked.getFullYear() - order))
          : clicked
      )
      if (selectionType === 'quarter') {
        setView('quarters')
        onCalendarDateChange?.(clicked, 'quarters')
      } else {
        setView('months')
        onCalendarDateChange?.(clicked, 'months')
      }
      return
    }
    if (!isDateDisabled(date, minState, maxState, disabledDates)) {
      if (range) {
        if (selectEndState) {
          if (startState && startState > date) {
            handleStartDateChange(setTimeFromDate(date, startState))
            handleEndDateChange(null)
            return
          }
          handleSelectEndChange(false)
          if (isDisableDateInRange(startState, date, disabledDates)) {
            handleStartDateChange(null)
            handleEndDateChange(null)
            return
          }
          handleEndDateChange(date)
          return
        }
        if (endState && endState < date) {
          handleStartDateChange(setTimeFromDate(date, startState))
          handleEndDateChange(null)
          handleSelectEndChange(true)
          return
        }
        if (isDisableDateInRange(date, endState, disabledDates)) {
          handleStartDateChange(null)
          handleEndDateChange(null)
          return
        }
        handleSelectEndChange(true)
        handleStartDateChange(date)
        return
      }
      handleStartDateChange(date)
    }
  }

  const handleCalendarKeyDown = (event, date, order) => {
    if (event.code === 'Space' || event.key === 'Enter') {
      event.preventDefault()
      if (
        (view === 'months' && selectionType !== 'month') ||
        (view === 'years' && selectionType !== 'year')
      ) {
        setFocusIndex(0)
      }
      handleCalendarClick(date, order)
    }
    if (
      event.key === 'ArrowRight' ||
      event.key === 'ArrowLeft' ||
      event.key === 'ArrowUp' ||
      event.key === 'ArrowDown'
    ) {
      event.preventDefault()
      if (
        (maxState &&
          date >= maxState &&
          (event.key === 'ArrowRight' || event.key === 'ArrowDown')) ||
        (minState &&
          date <= minState &&
          (event.key === 'ArrowLeft' || event.key === 'ArrowUp'))
      ) {
        return
      }
      let target = event.target
      if (selectionType === 'week' && target.tabIndex === -1) {
        target = target.closest('tr[tabindex="0"]')
      }
      const cells = getSelectableDates(rootRef.current)
      const index = cells.indexOf(target)
      const isFirst = index === 0
      const isLast = index === cells.length - 1
      const distance = { start: index, end: cells.length - (index + 1) }
      const steps = {
        ArrowRight: 1,
        ArrowLeft: -1,
        ArrowUp:
          selectionType === 'week' && view === 'days'
            ? -1
            : view === 'days'
              ? -7
              : -3,
        ArrowDown:
          selectionType === 'week' && view === 'days'
            ? 1
            : view === 'days'
              ? 7
              : 3,
      }
      if (
        (event.key === 'ArrowRight' && isLast) ||
        (event.key === 'ArrowDown' && distance.end < steps.ArrowDown) ||
        (event.key === 'ArrowLeft' && isFirst) ||
        (event.key === 'ArrowUp' && distance.start < Math.abs(steps.ArrowUp))
      ) {
        const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown'
        if (view === 'days') updateCalendarDate(0, forward ? 1 : -1)
        if (view === 'months' || view === 'quarters') {
          updateCalendarDate(forward ? 1 : -1)
        }
        if (view === 'years') updateCalendarDate(forward ? 10 : -10)
        setTimeout(() => {
          const next = getSelectableDates(target.parentNode?.parentNode)
          if (next.length > 0 && event.key === 'ArrowRight') next[0].focus()
          if (next.length > 0 && event.key === 'ArrowLeft') next.at(-1)?.focus()
          if (next.length > 0 && event.key === 'ArrowDown') {
            next[steps.ArrowDown - (cells.length - index)].focus()
          }
          if (next.length > 0 && event.key === 'ArrowUp') {
            next[next.length - (Math.abs(steps.ArrowUp) + 1 - (index + 1))].focus()
          }
        }, 1)
        return
      }
      if (cells[index + steps[event.key]].tabIndex === 0) {
        cells[index + steps[event.key]].focus()
        return
      }
      for (
        let i = index;
        i < cells.length;
        event.key === 'ArrowRight' || event.key === 'ArrowDown' ? i++ : i--
      ) {
        if (cells[i + steps[event.key]].tabIndex === 0) {
          cells[i + steps[event.key]].focus()
          break
        }
      }
    }
  }

  const handleDateHover = (date) => {
    if (isDateDisabled(date, minState, maxState, disabledDates)) return
    date = setTimeFromDate(date, selectEndDate ? endState : startState)
    setHoverDate(date)
    if (date) onDateHover?.(formatDateValue(date, selectionType))
  }

  const handleDateLeave = () => {
    setHoverDate(null)
    onDateHover?.(null)
  }

  const handleNavigationClick = (direction, isYear = false) => {
    if (direction === 'prev') {
      if (isYear) {
        updateCalendarDate(view === 'years' ? -10 : -1)
        return
      }
      if (view !== 'days') {
        updateCalendarDate(-1)
        return
      }
      updateCalendarDate(0, -1)
      return
    }
    if (direction === 'next') {
      if (isYear) {
        updateCalendarDate(view === 'years' ? 10 : 1)
        return
      }
      if (view !== 'days') {
        updateCalendarDate(1)
        return
      }
      updateCalendarDate(0, 1)
    }
  }

  return (
    <div
      className={classNames(
        'calendars',
        {
          [`select-${selectionType}`]: selectionType && view === 'days',
          'show-week-numbers': showWeekNumber,
        },
        className
      )}
      ref={forkedRef}
    >
      {activeDate &&
        Array.from({ length: calendars }, (_, order) => {
          const panelDate = getCalendarDate(activeDate, order, view)
          return (
            <div key={order} className={classNames('calendar', view)}>
              <CCalendarNavigation
                ariaNavNextMonthLabel={ariaNavNextMonthLabel}
                ariaNavNextYearLabel={ariaNavNextYearLabel}
                ariaNavPrevMonthLabel={ariaNavPrevMonthLabel}
                ariaNavPrevYearLabel={ariaNavPrevYearLabel}
                calendarDate={panelDate}
                locale={locale}
                navigation={navigation}
                navNextDoubleIcon={navNextDoubleIcon}
                navNextIcon={navNextIcon}
                navPrevDoubleIcon={navPrevDoubleIcon}
                navPrevIcon={navPrevIcon}
                navYearFirst={navYearFirst}
                onMonthClick={() => setView('months')}
                onNavigationClick={handleNavigationClick}
                onYearClick={() => setView('years')}
                view={view}
              />
              <CCalendarPanel
                calendarDate={panelDate}
                dayFormat={dayFormat}
                disabledDates={disabledDates}
                endDate={endState}
                firstDayOfWeek={firstDayOfWeek}
                hoverDate={hoverDate}
                locale={locale}
                maxDate={maxState}
                minDate={minState}
                monthFormat={monthFormat}
                onCalendarClick={(date) => handleCalendarClick(date, order)}
                onCalendarKeyDown={(event, date) =>
                  handleCalendarKeyDown(event, date, order)
                }
                onCalendarMouseEnter={handleDateHover}
                onCalendarMouseLeave={handleDateLeave}
                renderDayCell={renderDayCell}
                renderMonthCell={renderMonthCell}
                renderQuarterCell={renderQuarterCell}
                renderYearCell={renderYearCell}
                selectAdjacementDays={selectAdjacementDays}
                selectEndDate={selectEndState}
                selectionType={selectionType}
                showAdjacementDays={showAdjacementDays}
                showWeekNumber={showWeekNumber}
                startDate={startState}
                view={view}
                weekdayFormat={weekdayFormat}
                weekNumbersLabel={weekNumbersLabel}
                yearFormat={yearFormat}
              />
            </div>
          )
        })}
    </div>
  )
}

CCalendar.propTypes = {
  ariaNavNextMonthLabel: PropTypes.string,
  ariaNavNextYearLabel: PropTypes.string,
  ariaNavPrevMonthLabel: PropTypes.string,
  ariaNavPrevYearLabel: PropTypes.string,
  className: PropTypes.string,
  calendarDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  calendars: PropTypes.number,
  dayFormat: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.oneOf(['2-digit', 'numeric']),
  ]),
  disabledDates: PropTypes.oneOfType([
    PropTypes.instanceOf(Date),
    PropTypes.array,
    PropTypes.func,
  ]),
  endDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  firstDayOfWeek: PropTypes.number,
  locale: PropTypes.string,
  maxDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  minDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  navigation: PropTypes.bool,
  navNextIcon: PropTypes.node,
  navNextDoubleIcon: PropTypes.node,
  navPrevIcon: PropTypes.node,
  navPrevDoubleIcon: PropTypes.node,
  navYearFirst: PropTypes.bool,
  range: PropTypes.bool,
  selectAdjacementDays: PropTypes.bool,
  selectionType: PropTypes.oneOf(['day', 'week', 'month', 'quarter', 'year']),
  showAdjacementDays: PropTypes.bool,
  showWeekNumber: PropTypes.bool,
  startDate: PropTypes.oneOfType([PropTypes.instanceOf(Date), PropTypes.string]),
  weekdayFormat: PropTypes.oneOfType([
    PropTypes.func,
    PropTypes.number,
    PropTypes.oneOf(['long', 'narrow', 'short']),
  ]),
  weekNumbersLabel: PropTypes.string,
  onDateHover: PropTypes.func,
  onCalendarDateChange: PropTypes.func,
  onEndDateChange: PropTypes.func,
  onSelectEndChange: PropTypes.func,
  onStartDateChange: PropTypes.func,
  onViewChanged: PropTypes.func,
}

CCalendar.displayName = 'CCalendar'

export { CCalendar as Calendar }
export default CCalendar
