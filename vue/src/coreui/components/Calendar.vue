<script>
import { defineComponent, h, nextTick, ref, watch } from 'vue'

const getWeekStartDate = year => {
  const jan4 = new Date(year, 0, 4)
  const day = jan4.getDay()
  const diff = day === 0 ? 6 : day - 1
  const target = new Date(jan4)
  target.setDate(jan4.getDate() - diff)
  return target
}

const getWeekDate = (year, week) => {
  const start = getWeekStartDate(year)
  const target = new Date(start)
  target.setDate(start.getDate() + (week - 1) * 7)
  return target
}

const getYearMonthIndex = date => date.getFullYear() * 12 + date.getMonth()

const getYearQuarterIndex = date => {
  const quarter = Math.floor(date.getMonth() / 3)
  return date.getFullYear() * 4 + quarter
}

const isOutsideRange = (val, min, max) => (min !== null && val < min) || (max !== null && val > max)

const areDatesInRangeValid = (start, end, min, max, disabledDates) => {
  const startTime = min ? Math.max(start.getTime(), min.getTime()) : start.getTime()
  const endTime = max ? Math.min(end.getTime(), max.getTime()) : end.getTime()
  for (let d = new Date(startTime); d.getTime() <= endTime; d.setDate(d.getDate() + 1)) {
    if (!isDateDisabled(d, min, max, disabledDates)) {
      return false
    }
  }
  return true
}

const clampDate = (date, min, max) => {
  if (min && date < min) return new Date(min)
  if (max && date > max) return new Date(max)
  return date
}

const parseWeek = str => {
  const [yearStr, weekStr] = str.split(/[Ww]/)
  return getWeekDate(parseYear(yearStr), Number.parseInt(weekStr, 10))
}

const parseWeekPattern = str => {
  for (const regex of [
    /^(\d{4})-W(\d{1,2})$/,
    /^(\d{4})W(\d{1,2})$/,
    /^(\d{4})\s+W(\d{1,2})$/
  ]) {
    const match = str.trim().match(regex)
    if (match) {
      return getWeekDate(parseYear(match[1]), Number.parseInt(match[2], 10))
    }
  }
  return parseWeek(str)
}

const parseQuarter = str => {
  for (const regex of [
    /^(\d{4})-Q(\d{1})$/,
    /^(\d{4})Q(\d{1})$/,
    /^(\d{4})\s+Q(\d{1})$/
  ]) {
    const match = str.trim().match(regex)
    if (match) {
      const year = parseYear(match[1])
      const q = Number.parseInt(match[2], 10)
      if (q >= 1 && q <= 4) {
        const month = (q - 1) * 3
        return new Date(year, month, 1)
      }
    }
  }
  return null
}

const parseMonth = str => {
  for (const regex of [
    /^(\d{2,4})[-/.\s](\d{1,2})$/,
    /^(\d{1,2})[-/.\s](\d{2,4})$/
  ]) {
    const match = str.trim().match(regex)
    if (match) {
      const part1 = match[1]
      const part2 = match[2]
      const num1 = Number.parseInt(part1, 10)
      const num2 = Number.parseInt(part2, 10)
      let year, month
      if (part1.length >= 3 || num1 >= 100) {
        year = parseYear(part1)
        month = num2 - 1
      } else if (part2.length >= 3 || num2 >= 100) {
        year = parseYear(part2)
        month = num1 - 1
      } else if (num2 >= 1 && num2 <= 12 && (num1 > 12 || num1 < 1)) {
        year = parseYear(part1)
        month = num2 - 1
      } else {
        year = parseYear(part2)
        month = num1 - 1
      }
      if (month >= 0 && month <= 11) {
        return new Date(year, month, 1)
      }
    }
  }
  return null
}

const parseYearString = str => {
  const s = String(str)
  const match = s.trim().match(/^(\d{2,4})$/)
  return match ? parseYearObject({ year: match[1] }) : parseNativeDate(s)
}

const defaultTimeOptions = {
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric'
}

export const getTimeFormat = (minutes, seconds) => ({
  hour: 'numeric',
  ...(minutes ? { minute: 'numeric' } : {}),
  ...(minutes && seconds ? { second: 'numeric' } : {})
})

const getSampleDateFormats = (locale, timepicker, timeOptions) => {
  const sample = new Date(2013, 11, 31, 17, 19, 22)
  const dateOpts = { year: 'numeric', month: 'numeric', day: 'numeric' }
  const opts = timepicker ? { ...dateOpts, ...timeOptions } : dateOpts
  const results = []
  try {
    results.push(sample.toLocaleString(locale, opts))
  } catch {
    results.push(sample.toLocaleString('en-US', opts))
  }
  const separators = ['/', '-', '.', ' ']
  const first = results[0]
  let sep = '/'
  if (first.includes('/')) sep = '/'
  else if (first.includes('-')) sep = '-'
  else if (first.includes('.')) sep = '.'
  for (const s of separators) {
    if (s !== sep) {
      const escaped = sep.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)
      const replaced = first.replaceAll(new RegExp(escaped, 'g'), s)
      results.push(replaced)
    }
  }
  return results
}

const patternToRegex = (pattern, timepicker) => {
  let escaped = pattern.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`)
  escaped = escaped
    .replace('2013', String.raw`(?<year>\d{2,4})`)
    .replace('12', String.raw`(?<month>\d{1,2})`)
    .replace('31', String.raw`(?<day>\d{1,2})`)
  if (timepicker) {
    escaped = escaped
      .replaceAll(/17|5/g, String.raw`(?<hour>\d{1,2})`)
      .replace('19', String.raw`(?<minute>\d{1,2})`)
      .replace('22', String.raw`(?<second>\d{1,2})`)
      .replaceAll(/AM|PM/gi, `(?<ampm>[APap][Mm])`)
  }
  return escaped
}

const matchDateGroups = (str, patterns, timepicker) => {
  for (const p of patterns) {
    const regexStr = patternToRegex(p, timepicker)
    const regex = RegExp(`^${regexStr}$`)
    const match = str.trim().match(regex)
    if (match?.groups) return match.groups
  }
  return null
}

const parseHours = (hourStr, ampm) => {
  const h = Number.parseInt(hourStr, 10)
  if (!ampm) return h
  const isPm = ampm.toLowerCase() === 'pm'
  if (isPm && h !== 12) return h + 12
  if (!isPm && h === 12) return 0
  return h
}

const isValidTime = (h, m, s) => h >= 0 && h <= 23 && m >= 0 && m <= 59 && s >= 0 && s <= 59

const isValidMonthDay = (m, d) => {
  const month = Number.parseInt(m, 10) - 1
  const day = Number.parseInt(d, 10)
  return month >= 0 && month <= 11 && day >= 1 && day <= 31
}

const createDateTimeFromGroups = groups => {
  const { year, month, day, hour, minute, second, ampm } = groups
  const y = parseYear(year)
  const m = Number.parseInt(month, 10) - 1
  const d = Number.parseInt(day, 10)
  const h = parseHours(hour, ampm)
  const min = Number.parseInt(minute ?? '0', 10) || 0
  const sec = Number.parseInt(second ?? '0', 10) || 0
  return isValidTime(h, min, sec) ? new Date(y, m, d, h, min, sec) : null
}

const createDateFromGroups = groups => {
  const { year, month, day } = groups
  if (!isValidMonthDay(month, day)) return null
  const y = parseYear(year)
  const m = Number.parseInt(month, 10) - 1
  return new Date(y, m, Number.parseInt(day, 10))
}

const getPartCount = formats =>
  formats.length === 0 ? 3 : formats[0].split(/[-/.\s:]+/).filter(e => e.length > 0).length

const parseLocaleDate = (str, locale, timepicker, timeOptions) => {
  const formats = getSampleDateFormats(locale, timepicker, timeOptions)
  const groups = matchDateGroups(str, formats, timepicker)
  if (!groups) {
    const trimmed = str.trim()
    const hasSep = /[-/.:]/.test(trimmed)
    const parts = trimmed.split(/[-/.\s:]+/).filter(e => e.length > 0)
    const expectedParts = getPartCount(formats)
    const hasMinParts = parts.length >= expectedParts
    return hasSep && hasMinParts ? parseNativeDate(str) : null
  }
  if ('year' in groups && 'month' in groups && 'day' in groups) {
    const { month, day } = groups
    if (!isValidMonthDay(month, day)) return null
  } else {
    return null
  }
  return timepicker ? createDateTimeFromGroups(groups) : createDateFromGroups(groups)
}

const parseNativeDate = str => {
  const d = new Date(Date.parse(str))
  return Number.isNaN(d.getTime()) ? null : d
}

export const parseDate = (
  val,
  selectionType,
  locale = 'en-US',
  timepicker = false,
  timeOptions = defaultTimeOptions
) => {
  if (val === null) return null
  if (val instanceof Date) return Number.isNaN(val.getTime()) ? null : val
  const str = val
  switch (selectionType) {
    case 'week':
      return parseWeekPattern(str)
    case 'month':
      return parseMonth(str)
    case 'quarter':
      return parseQuarter(str)
    case 'year':
      return parseYearString(str)
    default:
      return parseLocaleDate(str, locale, timepicker, timeOptions)
  }
}

export const parseDateString = (
  str,
  locale = 'en-US',
  timepicker = false,
  selectionType = 'day',
  timeOptions = defaultTimeOptions
) =>
  !str || typeof str !== 'string'
    ? null
    : parseDate(str, selectionType, locale, timepicker, timeOptions)

const chunkArray = (arr, count) => {
  const size = Math.ceil(arr.length / count)
  return Array.from({ length: count })
    .fill('')
    .map((_, i) => arr.slice(i * size, (i + 1) * size))
}

const adjustCalendarDate = (date, offset, view) => {
  if (offset !== 0 && view === 'days') return new Date(date.getFullYear(), date.getMonth() + offset, 1)
  if (offset !== 0 && (view === 'months' || view === 'quarters'))
    return new Date(date.getFullYear() + offset, date.getMonth(), 1)
  if (offset !== 0 && view === 'years') return new Date(date.getFullYear() + 12 * offset, date.getMonth(), 1)
  return date
}

export const formatDateForSelectionType = (date, selectionType) => {
  if (date === null) return null
  if (selectionType === 'week') {
    const { year, weekNumber } = getWeekInfo(date)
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

const getMonthNames = (locale, format = 'short') =>
  Array.from({ length: 12 }, (_, i) => new Date(2000, i, 1).toLocaleString(locale, { month: format }))

const getFocusableCells = (el, selector = 'tr[tabindex="0"], td[tabindex="0"]') =>
  [...Element.prototype.querySelectorAll.call(el, selector)]

const getYearRange = (year, offset = 6) =>
  Array.from({ length: offset * 2 }, (_, i) => year - offset + i)

const getPreviousMonthDays = (year, month, firstDayOfWeek) => {
  const days = []
  const d = new Date(year, month)
  const y = d.getFullYear()
  const m = d.getMonth()
  let count = 6 - (6 - new Date(y, m, 1).getDay()) - firstDayOfWeek
  if (firstDayOfWeek) {
    count = count < 0 ? 7 + count : count
  }
  for (let i = count * -1; i < 0; i++) {
    days.push({ date: new Date(y, m, i + 1), month: 'previous' })
  }
  return days
}

const getCurrentMonthDays = (year, month) => {
  const days = []
  const total = new Date(year, month + 1, 0).getDate()
  for (let i = 1; i <= total; i++) {
    days.push({ date: new Date(year, month, i), month: 'current' })
  }
  return days
}

const getNextMonthDays = (year, month, prevDays, curDays) => {
  const days = []
  const count = 42 - (prevDays.length + curDays.length)
  for (let i = 1; i <= count; i++) {
    days.push({ date: new Date(year, month + 1, i), month: 'next' })
  }
  return days
}

const getWeekInfo = date => {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7))
  const week1 = new Date(d)
  week1.setMonth(0, 4)
  return {
    weekNumber: 1 + Math.round((d.getTime() - week1.getTime()) / 6048e5),
    year: d.getFullYear()
  }
}

const buildCalendarGrid = (year, month, firstDayOfWeek) => {
  const prevDays = getPreviousMonthDays(year, month, firstDayOfWeek)
  const curDays = getCurrentMonthDays(year, month)
  const nextDays = getNextMonthDays(year, month, prevDays, curDays)
  const allDays = [...prevDays, ...curDays, ...nextDays]
  const weeks = []
  allDays.forEach((item, idx) => {
    if (idx % 7 === 0 || weeks.length === 0) {
      weeks.push({ week: { number: 0, year: 0 }, days: [] })
    }
    if ((idx + 1) % 7 === 0) {
      const { weekNumber, year: y } = getWeekInfo(item.date)
      const lastWeek = weeks.at(-1)
      if (lastWeek) {
        lastWeek.week = { number: weekNumber, year: y }
      }
    }
    const currentWeek = weeks.at(-1)
    if (currentWeek) {
      currentWeek.days.push(item)
    }
  })
  return weeks
}

export const isDateDisabled = (date, minDate, maxDate, disabledDates) => {
  if ((minDate && date < minDate) || (maxDate && date > maxDate)) return true
  if (disabledDates === undefined) return false
  if (typeof disabledDates === 'function') return disabledDates(date)
  if (disabledDates instanceof Date && isSameDay(date, disabledDates)) return true
  if (Array.isArray(disabledDates) && disabledDates) {
    for (const item of disabledDates) {
      if (
        (typeof item === 'function' && item(date)) ||
        (Array.isArray(item) && isDateBetween(date, item[0], item[1])) ||
        (item instanceof Date && isSameDay(date, item))
      ) {
        return true
      }
    }
  }
  return false
}

const isDateBetween = (date, start, end) => {
  const d = resetTime(date)
  const s = start ? resetTime(start) : null
  const e = end ? resetTime(end) : null
  return !(!s || !e || s > d || d > e)
}

const isDateSelected = (date, start, end) =>
  !!((start !== null && isSameDay(start, date)) || (end !== null && isSameDay(end, date)))

const hasDisabledDatesBetween = (start, end, disabledDates) => {
  if (start && end) {
    const cur = new Date(start)
    let found = false
    while (cur < end) {
      cur.setDate(cur.getDate() + 1)
      if (isDateDisabled(cur, null, null, disabledDates)) {
        found = true
        break
      }
    }
    return found
  }
  return false
}

const isMonthDisabled = (date, minDate, maxDate, disabledDates) => {
  if (
    isOutsideRange(
      getYearMonthIndex(date),
      minDate ? getYearMonthIndex(minDate) : null,
      maxDate ? getYearMonthIndex(maxDate) : null
    )
  ) {
    return true
  }
  if (disabledDates === undefined) return false
  const y = date.getFullYear()
  const m = date.getMonth()
  return areDatesInRangeValid(
    new Date(y, m, 1),
    new Date(y, m + 1, 0),
    minDate,
    maxDate,
    disabledDates
  )
}

const isMonthSelected = (date, start, end) => {
  const y = date.getFullYear()
  const m = date.getMonth()
  return (
    (start !== null && y === start.getFullYear() && m === start.getMonth()) ||
    (end !== null && y === end.getFullYear() && m === end.getMonth())
  )
}

const isMonthBetween = (date, start, end) => {
  const s = start ? getYearMonthIndex(start) : null
  const e = end ? getYearMonthIndex(end) : null
  const cur = getYearMonthIndex(date)
  return !!(s && e && s <= cur && cur <= e)
}

const isQuarterDisabled = (date, minDate, maxDate, disabledDates) => {
  if (
    isOutsideRange(
      getYearQuarterIndex(date),
      minDate ? getYearQuarterIndex(minDate) : null,
      maxDate ? getYearQuarterIndex(maxDate) : null
    )
  ) {
    return true
  }
  if (disabledDates === undefined) return false
  const y = date.getFullYear()
  const m = Math.floor(date.getMonth() / 3) * 3
  return areDatesInRangeValid(
    new Date(y, m, 1),
    new Date(y, m + 3, 0),
    minDate,
    maxDate,
    disabledDates
  )
}

const isQuarterSelected = (date, start, end) => {
  const y = date.getFullYear()
  const q = Math.floor(date.getMonth() / 3)
  if (start !== null) {
    if (y === start.getFullYear() && q === Math.floor(start.getMonth() / 3)) return true
  }
  if (end !== null) {
    if (y === end.getFullYear() && q === Math.floor(end.getMonth() / 3)) return true
  }
  return false
}

const isQuarterBetween = (date, start, end) => {
  const s = start ? getYearQuarterIndex(start) : null
  const e = end ? getYearQuarterIndex(end) : null
  const cur = getYearQuarterIndex(date)
  return !!(s && e && s <= cur && cur <= e)
}

const isSameDay = (a, b) =>
  a instanceof Date && b instanceof Date
    ? a.getDate() === b.getDate() &&
      a.getMonth() === b.getMonth() &&
      a.getFullYear() === b.getFullYear()
    : a === null && b === null

const isToday = date => isSameDay(date, new Date())

const isYearDisabled = (date, minDate, maxDate, disabledDates) => {
  const y = date.getFullYear()
  if (isOutsideRange(y, minDate ? minDate.getFullYear() : null, maxDate ? maxDate.getFullYear() : null)) {
    return true
  }
  return (
    disabledDates !== undefined &&
    areDatesInRangeValid(new Date(y, 0, 1), new Date(y, 11, 31), minDate, maxDate, disabledDates)
  )
}

const isYearSelected = (date, start, end) => {
  const y = date.getFullYear()
  return (start !== null && y === start.getFullYear()) || (end !== null && y === end.getFullYear())
}

const isYearBetween = (date, start, end) => {
  const y = date.getFullYear()
  const s = start ? start.getFullYear() : null
  const e = end ? end.getFullYear() : null
  return !!(s && e && s <= y && y <= e)
}

const resetTime = date => {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

const copyTime = (target, source) => {
  if (target === null) return null
  if (!(source instanceof Date)) return target
  const d = new Date(target)
  d.setHours(source.getHours(), source.getMinutes(), source.getSeconds(), source.getMilliseconds())
  return d
}

const parseYear = str => {
  let y = Number.parseInt(str, 10)
  if (y < 100) {
    const currentYear = new Date().getFullYear()
    y = Math.floor(currentYear / 100) * 100 + y
    if (y > currentYear + 50) y -= 100
  }
  return y
}

const parseYearObject = obj => {
  const { year } = obj
  const y = parseYear(year)
  return new Date(y, 0, 1)
}

const CCalendar = defineComponent({
  name: 'CCalendar',
  props: {
    ariaNavNextMonthLabel: { type: String, default: 'Next month' },
    ariaNavNextYearLabel: { type: String, default: 'Next year' },
    ariaNavPrevMonthLabel: { type: String, default: 'Previous month' },
    ariaNavPrevYearLabel: { type: String, default: 'Previous year' },
    calendarDate: null,
    calendars: { type: Number, default: 1 },
    dayFormat: {
      type: [Function, String],
      default: 'numeric',
      required: false,
      validator: value =>
        typeof value === 'string'
          ? ['numeric', '2-digit'].includes(value)
          : // Quirk (kept from dist): duplicated typeof value === 'function' check
            typeof value === 'function' || typeof value === 'function'
    },
    disabledDates: { type: [Array, Date, Function] },
    endDate: null,
    firstDayOfWeek: { type: Number, default: 1 },
    locale: { type: String, default: 'default' },
    maxDate: null,
    minDate: null,
    monthFormat: {
      type: String,
      default: 'short',
      validator: value => ['long', 'narrow', 'short', 'numeric', '2-digit'].includes(value)
    },
    navigation: { type: Boolean, default: true },
    navYearFirst: Boolean,
    range: Boolean,
    selectEndDate: Boolean,
    selectAdjacementDays: Boolean,
    selectionType: {
      type: String,
      default: 'day',
      validator: value => ['day', 'week', 'month', 'quarter', 'year'].includes(value)
    },
    showAdjacementDays: { type: Boolean, default: true },
    showWeekNumber: Boolean,
    startDate: null,
    weekdayFormat: {
      type: [Function, Number, String],
      default: 2,
      validator: value =>
        typeof value === 'string'
          ? ['long', 'narrow', 'short'].includes(value)
          : typeof value === 'number' || typeof value === 'function'
    },
    weekNumbersLabel: String,
    yearFormat: {
      type: String,
      default: 'numeric',
      validator: value => ['numeric', '2-digit'].includes(value)
    }
  },
  emits: [
    'date-hover',
    'calendar-date-change',
    'start-date-change',
    'end-date-change',
    'select-end-change'
  ],
  setup(props, { slots, emit }) {
    const calendarsRef = ref()
    const getDefaultCalendarDate = () =>
      clampDate(
        new Date(),
        props.minDate ? parseDate(props.minDate, props.selectionType) : null,
        props.maxDate ? parseDate(props.maxDate, props.selectionType) : null
      )

    const calendarDate = ref(
      props.calendarDate
        ? parseDate(props.calendarDate, props.selectionType)
        : props.startDate
          ? parseDate(props.startDate, props.selectionType)
          : getDefaultCalendarDate()
    )
    const startDate = ref(props.startDate ? parseDate(props.startDate, props.selectionType) : null)
    const endDate = ref(props.endDate ? parseDate(props.endDate, props.selectionType) : null)
    const hoveredDate = ref(null)
    const maxDate = ref(props.maxDate ? parseDate(props.maxDate, props.selectionType) : null)
    const minDate = ref(props.minDate ? parseDate(props.minDate, props.selectionType) : null)
    const selectEndDate = ref(props.selectEndDate)
    const currentView = ref('days')

    watch(
      () => props.selectionType,
      () => {
        currentView.value =
          { day: 'days', week: 'days', month: 'months', quarter: 'quarters', year: 'years' }[
            props.selectionType
          ] || 'days'
      },
      { immediate: true }
    )

    watch(
      () => props.calendarDate,
      () => {
        if (props.calendarDate === null) {
          calendarDate.value = getDefaultCalendarDate()
          return
        }
        props.calendarDate && (calendarDate.value = parseDate(props.calendarDate, props.selectionType))
      }
    )

    watch(
      () => props.startDate,
      () => {
        const parsed = props.startDate ? parseDate(props.startDate, props.selectionType) : null
        isSameDay(parsed, startDate.value) || (startDate.value = parsed)
      }
    )

    watch(
      () => props.endDate,
      () => {
        const parsed = props.endDate ? parseDate(props.endDate, props.selectionType) : null
        isSameDay(parsed, endDate.value) || (endDate.value = parsed)
      }
    )

    watch(
      () => props.maxDate,
      () => {
        maxDate.value = props.maxDate ? parseDate(props.maxDate, props.selectionType) : null
      }
    )

    watch(
      () => props.minDate,
      () => {
        minDate.value = props.minDate ? parseDate(props.minDate, props.selectionType) : null
      }
    )

    watch(
      () => props.selectEndDate,
      () => {
        selectEndDate.value = props.selectEndDate
      }
    )

    watch(startDate, () => {
      emit('start-date-change', formatDateForSelectionType(startDate.value, props.selectionType))
    })

    watch(endDate, () => {
      emit('end-date-change', formatDateForSelectionType(endDate.value, props.selectionType))
    })

    watch(selectEndDate, val => {
      emit('select-end-change', val)
    })

    const navigate = (yearDiff, monthDiff = 0, monthIndex) => {
      if (calendarDate.value === null) return
      const year = calendarDate.value.getFullYear()
      const month = calendarDate.value.getMonth()
      const target = new Date(year, month, 1)
      yearDiff && target.setFullYear(target.getFullYear() + yearDiff)
      monthDiff && target.setMonth(target.getMonth() + monthDiff)
      typeof monthIndex === 'number' && target.setMonth(monthIndex)
      calendarDate.value = target
      emit('calendar-date-change', target, currentView.value)
    }

    const handleDateSelect = (date, panelIndex) => {
      const targetDate = new Date(date)
      if (currentView.value === 'days') {
        calendarDate.value = panelIndex
          ? new Date(targetDate.setMonth(targetDate.getMonth() - panelIndex))
          : targetDate
      }
      if (currentView.value === 'months' && props.selectionType !== 'month') {
        calendarDate.value = panelIndex
          ? new Date(targetDate.setMonth(targetDate.getMonth() - panelIndex))
          : targetDate
        currentView.value = 'days'
        emit('calendar-date-change', calendarDate.value, 'days')
        return
      }
      if (currentView.value === 'years' && props.selectionType !== 'year') {
        calendarDate.value = panelIndex
          ? new Date(targetDate.setFullYear(targetDate.getFullYear() - panelIndex))
          : targetDate
        currentView.value = props.selectionType === 'quarter' ? 'quarters' : 'months'
        emit('calendar-date-change', calendarDate.value, currentView.value)
        return
      }
      if (!isDateDisabled(date, minDate.value, maxDate.value, props.disabledDates)) {
        if (props.range) {
          if (selectEndDate.value) {
            if (startDate.value && startDate.value > date) {
              startDate.value = copyTime(date, startDate.value)
              endDate.value = null
              return
            }
            selectEndDate.value = false
            if (hasDisabledDatesBetween(startDate.value, date, props.disabledDates)) {
              startDate.value = null
              endDate.value = null
              return
            }
            endDate.value = copyTime(date, endDate.value)
            return
          }
          if (endDate.value && endDate.value < date) {
            startDate.value = copyTime(date, startDate.value)
            endDate.value = null
            selectEndDate.value = true
            return
          }
          if (hasDisabledDatesBetween(date, endDate.value, props.disabledDates)) {
            startDate.value = null
            endDate.value = null
            return
          }
          selectEndDate.value = true
          startDate.value = copyTime(date, startDate.value)
          return
        }
        startDate.value = copyTime(date, startDate.value)
      }
    }

    const handleKeyDown = (event, date, panelIndex) => {
      if (event.code === 'Space' || event.key === 'Enter') {
        event.preventDefault()
        const prevView = currentView.value
        handleDateSelect(date, panelIndex)
        if (
          (prevView === 'months' && props.selectionType !== 'month') ||
          (prevView === 'quarters' && props.selectionType !== 'quarter') ||
          (prevView === 'years' && props.selectionType !== 'year')
        ) {
          nextTick(() => {
            getFocusableCells(calendarsRef.value)[0]?.focus()
          })
        }
      }
      if (
        event.key === 'ArrowRight' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowUp' ||
        event.key === 'ArrowDown'
      ) {
        event.preventDefault()
        if (
          (maxDate.value &&
            date >= maxDate.value &&
            (event.key === 'ArrowRight' || event.key === 'ArrowDown')) ||
          (minDate.value &&
            date <= minDate.value &&
            (event.key === 'ArrowLeft' || event.key === 'ArrowUp'))
        ) {
          return
        }
        let targetEl = event.target
        if (props.selectionType === 'week' && targetEl.tabIndex === -1) {
          targetEl = targetEl.closest('tr[tabindex="0"]')
        }
        const focusableCells = getFocusableCells(calendarsRef.value)
        const currentIndex = focusableCells.indexOf(targetEl)
        const isFirst = currentIndex === 0
        const isLast = currentIndex === focusableCells.length - 1
        const bounds = { start: currentIndex, end: focusableCells.length - (currentIndex + 1) }
        const arrowOffsets = {
          ArrowRight: 1,
          ArrowLeft: -1,
          ArrowUp:
            props.selectionType === 'week' && currentView.value === 'days'
              ? -1
              : currentView.value === 'days'
                ? -7
                : currentView.value === 'quarters'
                  ? -2
                  : -3,
          ArrowDown:
            props.selectionType === 'week' && currentView.value === 'days'
              ? 1
              : currentView.value === 'days'
                ? 7
                : currentView.value === 'quarters'
                  ? 2
                  : 3
        }
        if (
          (event.key === 'ArrowRight' && isLast) ||
          (event.key === 'ArrowDown' && bounds.end < arrowOffsets.ArrowDown) ||
          (event.key === 'ArrowLeft' && isFirst) ||
          (event.key === 'ArrowUp' && bounds.start < Math.abs(arrowOffsets.ArrowUp))
        ) {
          if (currentView.value === 'days') {
            navigate(0, event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1)
          }
          if (currentView.value === 'months' || currentView.value === 'quarters') {
            navigate(event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1)
          }
          if (currentView.value === 'years') {
            navigate(event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 10 : -10)
          }
          setTimeout(() => {
            const parentFocusable = getFocusableCells(targetEl.parentNode?.parentNode)
            if (parentFocusable.length > 0 && event.key === 'ArrowRight') {
              parentFocusable[0].focus()
            }
            if (parentFocusable.length > 0 && event.key === 'ArrowLeft') {
              parentFocusable.at(-1)?.focus()
            }
            if (parentFocusable.length > 0 && event.key === 'ArrowDown') {
              parentFocusable[arrowOffsets.ArrowDown - (focusableCells.length - currentIndex)].focus()
            }
            if (parentFocusable.length > 0 && event.key === 'ArrowUp') {
              parentFocusable[
                parentFocusable.length - (Math.abs(arrowOffsets.ArrowUp) + 1 - (currentIndex + 1))
              ].focus()
            }
          }, 1)
          return
        }
        if (focusableCells[currentIndex + arrowOffsets[event.key]].tabIndex === 0) {
          focusableCells[currentIndex + arrowOffsets[event.key]].focus()
          return
        }
        for (
          let i = currentIndex;
          i < focusableCells.length;
          event.key === 'ArrowRight' || event.key === 'ArrowDown' ? i++ : i--
        ) {
          if (focusableCells[i + arrowOffsets[event.key]].tabIndex === 0) {
            focusableCells[i + arrowOffsets[event.key]].focus()
            break
          }
        }
      }
    }

    const handleDateHover = date => {
      if (!isDateDisabled(date, minDate.value, maxDate.value, props.disabledDates)) {
        const adjustedDate = copyTime(date, selectEndDate.value ? endDate.value : startDate.value)
        hoveredDate.value = adjustedDate
        emit('date-hover', formatDateForSelectionType(adjustedDate, props.selectionType))
      }
    }

    const handleDateLeave = () => {
      hoveredDate.value = null
      emit('date-hover', null)
    }

    const handleNavClick = (direction, isYear = false) => {
      if (direction === 'prev') {
        if (isYear) {
          navigate(currentView.value === 'years' ? -10 : -1)
          return
        }
        if (currentView.value !== 'days') {
          navigate(-1)
          return
        }
        navigate(0, -1)
        return
      }
      if (direction === 'next') {
        if (isYear) {
          navigate(currentView.value === 'years' ? 10 : 1)
          return
        }
        if (currentView.value !== 'days') {
          navigate(1)
          return
        }
        navigate(0, 1)
        return
      }
    }

    const renderCalendarTable = (panelDate, panelIndex) => {
      const monthGrid = buildCalendarGrid(
        panelDate.getFullYear(),
        panelDate.getMonth(),
        props.firstDayOfWeek
      )
      const monthChunks = chunkArray(getMonthNames(props.locale, props.monthFormat), 4)
      const yearChunks = chunkArray(getYearRange(panelDate.getFullYear()), 4)
      const firstWeekDays = monthGrid[0].days

      return h('table', {}, [
        currentView.value === 'days' &&
          h(
            'thead',
            {},
            h('tr', {}, [
              props.showWeekNumber &&
                h(
                  'th',
                  { class: 'calendar-cell' },
                  h('div', { class: 'calendar-header-cell-inner' }, props.weekNumbersLabel)
                ),
              firstWeekDays.map(({ date: dayDate }) =>
                h(
                  'th',
                  {
                    class: 'calendar-cell',
                    abbr: dayDate.toLocaleDateString(props.locale, { weekday: 'long' })
                  },
                  h(
                    'div',
                    { class: 'calendar-header-cell-inner' },
                    typeof props.weekdayFormat === 'function'
                      ? props.weekdayFormat(dayDate)
                      : typeof props.weekdayFormat === 'string'
                        ? dayDate.toLocaleDateString(props.locale, { weekday: props.weekdayFormat })
                        : dayDate
                            .toLocaleDateString(props.locale, { weekday: 'long' })
                            .slice(0, props.weekdayFormat)
                  )
                )
              )
            ])
          ),
        h('tbody', {}, [
          currentView.value === 'days' &&
            monthGrid.map(({ week, days }) => {
              const { date: firstDate } = days[0]
              const disabled = isDateDisabled(
                firstDate,
                minDate.value,
                maxDate.value,
                props.disabledDates
              )
              const selected = isDateSelected(firstDate, startDate.value, endDate.value)
              return h(
                'tr',
                {
                  class: [
                    'calendar-row',
                    props.selectionType === 'week' && {
                      disabled,
                      range:
                        props.selectionType === 'week' &&
                        isDateBetween(firstDate, startDate.value, endDate.value),
                      'range-hover':
                        props.selectionType === 'week' && hoveredDate.value && selectEndDate.value
                          ? isDateBetween(firstDate, startDate.value, hoveredDate.value)
                          : isDateBetween(firstDate, hoveredDate.value, endDate.value),
                      selected
                    }
                  ],
                  ...(props.selectionType === 'week' && {
                    tabindex: disabled ? -1 : 0,
                    ...(selected && { 'aria-selected': true }),
                    ...(!disabled && {
                      onBlur: () => handleDateLeave(),
                      onClick: () => handleDateSelect(firstDate, panelIndex),
                      onFocus: () => handleDateHover(firstDate),
                      onKeydown: e => handleKeyDown(e, firstDate, panelIndex),
                      onMouseenter: () => handleDateHover(firstDate),
                      onMouseleave: () => handleDateLeave()
                    })
                  })
                },
                [
                  props.showWeekNumber &&
                    h('th', { class: 'calendar-cell-week-number' }, week.number),
                  days.map(({ date: dayDate, month: monthType }) => {
                    const dayDisabled = isDateDisabled(
                      dayDate,
                      minDate.value,
                      maxDate.value,
                      props.disabledDates
                    )
                    const daySelected = isDateSelected(dayDate, startDate.value, endDate.value)
                    const dayInRange = isDateBetween(dayDate, startDate.value, endDate.value)
                    const isCurrentMonth = monthType === 'current'
                    const today = isCurrentMonth && isToday(dayDate)

                    return monthType === 'current' || props.showAdjacementDays
                      ? h(
                          'td',
                          {
                            class: [
                              'calendar-cell',
                              {
                                ...(props.selectionType === 'day' && {
                                  clickable:
                                    monthType !== 'current' && props.selectAdjacementDays,
                                  disabled: dayDisabled,
                                  'range-hover':
                                    monthType === 'current' &&
                                    (hoveredDate.value && selectEndDate.value
                                      ? isDateBetween(dayDate, startDate.value, hoveredDate.value)
                                      : isDateBetween(dayDate, hoveredDate.value, endDate.value)),
                                  range: monthType === 'current' && dayInRange,
                                  selected: daySelected
                                }),
                                [monthType]: true,
                                today
                              }
                            ],
                            tabindex:
                              props.selectionType === 'day' &&
                              (monthType === 'current' || props.selectAdjacementDays) &&
                              !dayDisabled
                                ? 0
                                : -1,
                            title: dayDate.toLocaleDateString(props.locale),
                            'aria-label': dayDate.toLocaleDateString(props.locale),
                            ...(today && { 'aria-current': 'date' }),
                            ...(daySelected && { 'aria-selected': true }),
                            ...(props.selectionType === 'day' &&
                              (monthType === 'current' || props.selectAdjacementDays) && {
                                onBlur: () => handleDateLeave(),
                                onClick: () => handleDateSelect(dayDate, panelIndex),
                                onFocus: () => handleDateHover(dayDate),
                                onKeydown: e => handleKeyDown(e, dayDate, panelIndex),
                                onMouseenter: () => handleDateHover(dayDate),
                                onMouseleave: () => handleDateLeave()
                              }),
                            ...(monthType !== 'current' &&
                              !props.selectAdjacementDays && {
                                onMouseenter: () => handleDateLeave()
                              })
                          },
                          h(
                            'div',
                            { class: 'calendar-cell-inner' },
                            slots.dayCell
                              ? slots.dayCell({
                                  date: dayDate,
                                  isDisabled: dayDisabled,
                                  isInCurrentMonth: isCurrentMonth,
                                  isInRange: dayInRange,
                                  isSelected: daySelected,
                                  isToday: today
                                })
                              : typeof props.dayFormat === 'function'
                                ? props.dayFormat(dayDate)
                                : dayDate.toLocaleDateString(props.locale, { day: props.dayFormat })
                          )
                        )
                      : h('td')
                  })
                ]
              )
            }),
          currentView.value === 'months' &&
            monthChunks.map((row, rowIdx) =>
              h(
                'tr',
                {},
                row.map((monthName, colIdx) => {
                  const monthNum = rowIdx * 3 + colIdx
                  const monthDate = new Date(panelDate.getFullYear(), monthNum, 1)
                  const disabled = isMonthDisabled(
                    monthDate,
                    minDate.value,
                    maxDate.value,
                    props.disabledDates
                  )
                  const selected = isMonthSelected(monthDate, startDate.value, endDate.value)
                  const inRange = isMonthBetween(monthDate, startDate.value, endDate.value)
                  return h(
                    'td',
                    {
                      class: [
                        'calendar-cell',
                        {
                          disabled,
                          selected,
                          'range-hover':
                            props.selectionType === 'month' &&
                            (hoveredDate.value && selectEndDate.value
                              ? isMonthBetween(monthDate, startDate.value, hoveredDate.value)
                              : isMonthBetween(monthDate, hoveredDate.value, endDate.value)),
                          range: inRange
                        }
                      ],
                      tabindex: disabled ? -1 : 0,
                      ...(selected && { 'aria-selected': true }),
                      ...(!disabled && {
                        onBlur: () => handleDateLeave(),
                        onClick: () => handleDateSelect(monthDate, rowIdx),
                        onFocus: () => handleDateHover(monthDate),
                        onKeydown: e => handleKeyDown(e, monthDate, rowIdx),
                        onMouseenter: () => handleDateHover(monthDate),
                        onMouseleave: () => handleDateLeave()
                      })
                    },
                    h(
                      'div',
                      { class: 'calendar-cell-inner' },
                      slots.monthCell
                        ? slots.monthCell({
                            date: monthDate,
                            isDisabled: disabled,
                            isInRange: inRange,
                            isSelected: selected
                          })
                        : monthName
                    )
                  )
                })
              )
            ),
          currentView.value === 'quarters' &&
            h(
              'tr',
              {},
              Array.from({ length: 4 }, (_, quarterIdx) => {
                const quarterDate = new Date(panelDate.getFullYear(), quarterIdx * 3, 1)
                const disabled = isQuarterDisabled(
                  quarterDate,
                  minDate.value,
                  maxDate.value,
                  props.disabledDates
                )
                const selected = isQuarterSelected(quarterDate, startDate.value, endDate.value)
                const inRange = isQuarterBetween(quarterDate, startDate.value, endDate.value)
                return h(
                  'td',
                  {
                    class: [
                      'calendar-cell',
                      'quarters',
                      {
                        disabled,
                        selected,
                        'range-hover':
                          props.selectionType === 'quarter' &&
                          (hoveredDate.value && selectEndDate.value
                            ? isQuarterBetween(quarterDate, startDate.value, hoveredDate.value)
                            : isQuarterBetween(quarterDate, hoveredDate.value, endDate.value)),
                        range: inRange
                      }
                    ],
                    tabindex: disabled ? -1 : 0,
                    ...(selected && { 'aria-selected': true }),
                    ...(!disabled && {
                      onBlur: () => handleDateLeave(),
                      onClick: () => handleDateSelect(quarterDate, quarterIdx),
                      onFocus: () => handleDateHover(quarterDate),
                      onKeydown: e => handleKeyDown(e, quarterDate, quarterIdx),
                      onMouseenter: () => handleDateHover(quarterDate),
                      onMouseleave: () => handleDateLeave()
                    })
                  },
                  h(
                    'div',
                    { class: 'calendar-cell-inner' },
                    slots.quarterCell
                      ? slots.quarterCell({
                          date: quarterDate,
                          isDisabled: disabled,
                          isInRange: inRange,
                          isSelected: selected
                        })
                      : `Q${quarterIdx + 1}`
                  )
                )
              })
            ),
          currentView.value === 'years' &&
            yearChunks.map(row =>
              h(
                'tr',
                {},
                row.map(yearNum => {
                  const yearDate = new Date(yearNum, 0, 1)
                  const disabled = isYearDisabled(
                    yearDate,
                    minDate.value,
                    maxDate.value,
                    props.disabledDates
                  )
                  const selected = isYearSelected(yearDate, startDate.value, endDate.value)
                  const inRange = isYearBetween(yearDate, startDate.value, endDate.value)
                  return h(
                    'td',
                    {
                      class: [
                        'calendar-cell year',
                        {
                          disabled,
                          selected,
                          'range-hover':
                            props.selectionType === 'year' &&
                            (hoveredDate.value && selectEndDate.value
                              ? isYearBetween(yearDate, startDate.value, hoveredDate.value)
                              : isYearBetween(yearDate, hoveredDate.value, endDate.value)),
                          range: inRange
                        }
                      ],
                      tabindex: disabled ? -1 : 0,
                      ...(selected && { 'aria-selected': true }),
                      ...(!disabled && {
                        onBlur: () => handleDateLeave(),
                        onClick: () => handleDateSelect(yearDate, panelIndex),
                        onFocus: () => handleDateHover(yearDate),
                        onKeydown: e => handleKeyDown(e, yearDate, panelIndex),
                        onMouseenter: () => handleDateHover(yearDate),
                        onMouseleave: () => handleDateLeave()
                      })
                    },
                    h(
                      'div',
                      { class: 'calendar-cell-inner' },
                      slots.yearCell
                        ? slots.yearCell({
                            date: yearDate,
                            isDisabled: disabled,
                            isInRange: inRange,
                            isSelected: selected
                          })
                        : yearDate.toLocaleDateString(props.locale, { year: props.yearFormat })
                    )
                  )
                })
              )
            )
        ])
      ])
    }

    const renderCalendarNav = panelDate =>
      h('div', { class: 'calendar-nav' }, [
        props.navigation &&
          h('div', { class: 'calendar-nav-prev' }, [
            h(
              'button',
              {
                type: 'button',
                class: 'calendar-nav-btn',
                'aria-label': props.ariaNavPrevYearLabel,
                onClick: () => handleNavClick('prev', true)
              },
              slots.navPrevDoubleIcon
                ? slots.navPrevDoubleIcon()
                : h('span', { class: 'calendar-nav-icon calendar-nav-icon-double-prev' })
            ),
            currentView.value === 'days' &&
              h(
                'button',
                {
                  type: 'button',
                  class: 'calendar-nav-btn',
                  'aria-label': props.ariaNavPrevMonthLabel,
                  onClick: () => handleNavClick('prev')
                },
                slots.navPrevIcon
                  ? slots.navPrevIcon()
                  : h('span', { class: 'calendar-nav-icon calendar-nav-icon-prev' })
              )
          ]),
        h(
          'div',
          {
            class: 'calendar-nav-date',
            'aria-live': 'polite',
            ...(props.navYearFirst && { style: { display: 'flex', justifyContent: 'center' } })
          },
          [
            currentView.value === 'days' &&
              h(
                'button',
                {
                  type: 'button',
                  class: 'calendar-nav-btn',
                  onClick: () => {
                    props.navigation && (currentView.value = 'months')
                  }
                },
                panelDate.toLocaleDateString(props.locale, { month: 'long' })
              ),
            h(
              'button',
              {
                type: 'button',
                class: 'calendar-nav-btn',
                onClick: () => {
                  props.navigation && (currentView.value = 'years')
                },
                ...(props.navYearFirst && { style: { order: '-1' } })
              },
              panelDate.toLocaleDateString(props.locale, { year: props.yearFormat })
            )
          ]
        ),
        props.navigation &&
          h('div', { class: 'calendar-nav-next' }, [
            currentView.value === 'days' &&
              h(
                'button',
                {
                  type: 'button',
                  class: 'calendar-nav-btn',
                  'aria-label': props.ariaNavNextMonthLabel,
                  onClick: () => handleNavClick('next')
                },
                slots.navNextIcon
                  ? slots.navNextIcon()
                  : h('span', { class: 'calendar-nav-icon calendar-nav-icon-next' })
              ),
            h(
              'button',
              {
                type: 'button',
                class: 'calendar-nav-btn',
                'aria-label': props.ariaNavNextYearLabel,
                onClick: () => handleNavClick('next', true)
              },
              slots.navNextDoubleIcon
                ? slots.navNextDoubleIcon()
                : h('span', { class: 'calendar-nav-icon calendar-nav-icon-double-next' })
            )
          ])
      ])

    return () =>
      h(
        'div',
        {
          class: [
            'calendars',
            {
              [`select-${props.selectionType}`]:
                props.selectionType && currentView.value === 'days',
              'show-week-numbers': props.showWeekNumber
            }
          ],
          ref: calendarsRef
        },
        [
          Array.from({ length: props.calendars }, (_, idx) => {
            const panelDate = adjustCalendarDate(calendarDate.value, idx, currentView.value)
            return h('div', { class: ['calendar', currentView.value] }, [
              renderCalendarNav(panelDate),
              renderCalendarTable(panelDate, idx)
            ])
          })
        ]
      )
  }
})

export {
  getTimeFormat as a,
  parseDateString as i,
  parseDate as n,
  isDateDisabled as o,
  formatDateForSelectionType as r
}

export default CCalendar
</script>
