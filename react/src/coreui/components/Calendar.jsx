import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { classNames } from '@/coreui/utils/classNames.js'
import { useForkedRef } from '../hooks/useForkedRef.js'

export const getTimeFormatOptions = (minutes, seconds) => ({
  hour: 'numeric',
  ...(minutes ? { minute: 'numeric' } : {}),
  ...(minutes && seconds ? { second: 'numeric' } : {}),
})

const getFirstThursdayOfYear = (year) => {
  const target = new Date(year, 0, 4)
  const day = target.getDay()
  const offset = day === 0 ? 6 : day - 1
  const result = new Date(target)
  result.setDate(target.getDate() - offset)
  return result
}

const getDateFromWeekNumber = (year, week) => {
  const firstThursday = getFirstThursdayOfYear(year)
  const target = new Date(firstThursday)
  target.setDate(firstThursday.getDate() + (week - 1) * 7)
  return target
}

export const getISOWeekAndYear = (date) => {
  const target = new Date(date)
  target.setHours(0, 0, 0, 0)
  target.setDate(target.getDate() + 3 - ((target.getDay() + 6) % 7))
  const firstThursday = new Date(target)
  firstThursday.setMonth(0, 4)
  return {
    weekNumber:
      1 +
      Math.round(
        (target.getTime() - firstThursday.getTime()) / 604800000
      ),
    year: target.getFullYear(),
  }
}

export const isSameDay = (a, b) =>
  a instanceof Date &&
  b instanceof Date &&
  a.getDate() === b.getDate() &&
  a.getMonth() === b.getMonth() &&
  a.getFullYear() === b.getFullYear()

export const isSameMonth = (a, b) =>
  a instanceof Date &&
  b instanceof Date &&
  a.getMonth() === b.getMonth() &&
  a.getFullYear() === b.getFullYear()

export const isSameQuarter = (a, b) =>
  a instanceof Date &&
  b instanceof Date &&
  Math.floor(a.getMonth() / 3) === Math.floor(b.getMonth() / 3) &&
  a.getFullYear() === b.getFullYear()

export const isSameYear = (a, b) =>
  a instanceof Date &&
  b instanceof Date &&
  a.getFullYear() === b.getFullYear()

export const isDateDisabled = (date, minDate, maxDate, disabledDates) => {
  if ((minDate && date < minDate) || (maxDate && date > maxDate)) {
    return true
  }
  if (disabledDates === undefined) return false
  if (typeof disabledDates === 'function') return disabledDates(date)
  if (disabledDates instanceof Date && isSameDay(date, disabledDates)) return true
  if (Array.isArray(disabledDates)) {
    for (const item of disabledDates) {
      if (typeof item === 'function' && item(date)) return true
      if (
        Array.isArray(item) &&
        item[0] &&
        item[1] &&
        date >= item[0] &&
        date <= item[1]
      ) {
        return true
      }
      if (item instanceof Date && isSameDay(date, item)) return true
    }
  }
  return false
}

export const formatDateValue = (date, selectionType) => {
  if (date === null || !date) return null
  if (selectionType === 'week') {
    const { year, weekNumber } = getISOWeekAndYear(date)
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
  if (selectionType === 'year') {
    return `${date.getFullYear()}`
  }
  return date
}

const parseWeekString = (str) => {
  for (const regex of [
    /^(\d{4})-W(\d{1,2})$/,
    /^(\d{4})W(\d{1,2})$/,
    /^(\d{4})\s+W(\d{1,2})$/,
  ]) {
    const match = str.trim().match(regex)
    if (match) {
      return getDateFromWeekNumber(
        Number.parseInt(match[1], 10),
        Number.parseInt(match[2], 10)
      )
    }
  }
  const parts = str.split(/[Ww]/)
  return getDateFromWeekNumber(
    Number.parseInt(parts[0], 10),
    Number.parseInt(parts[1], 10)
  )
}

const parseQuarterString = (str) => {
  for (const regex of [
    /^(\d{4})-Q(\d{1})$/,
    /^(\d{4})Q(\d{1})$/,
    /^(\d{4})\s+Q(\d{1})$/,
  ]) {
    const match = str.trim().match(regex)
    if (match) {
      const year = Number.parseInt(match[1], 10)
      const q = Number.parseInt(match[2], 10)
      if (q >= 1 && q <= 4) {
        return new Date(year, (q - 1) * 3, 1)
      }
    }
  }
  return null
}

const parseMonthString = (str) => {
  for (const regex of [
    /^(\d{2,4})[-/.\s](\d{1,2})$/,
    /^(\d{1,2})[-/.\s](\d{2,4})$/,
  ]) {
    const match = str.trim().match(regex)
    if (match) {
      const p1 = Number.parseInt(match[1], 10)
      const p2 = Number.parseInt(match[2], 10)
      let year
      let month
      if (match[1].length >= 3 || p1 >= 100) {
        year = p1
        month = p2 - 1
      } else if (match[2].length >= 3 || p2 >= 100) {
        year = p2
        month = p1 - 1
      } else if (p2 >= 1 && p2 <= 12 && (p1 > 12 || p1 < 1)) {
        year = p1
        month = p2 - 1
      } else {
        year = p2
        month = p1 - 1
      }
      if (month >= 0 && month <= 11) {
        return new Date(year, month, 1)
      }
    }
  }
  return null
}

const parseYearString = (str) => {
  const match = String(str).trim().match(/^(\d{2,4})$/)
  if (match) {
    return new Date(Number.parseInt(match[1], 10), 0, 1)
  }
  const parsed = new Date(Date.parse(str))
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export const parseDateStringOrDate = (
  val,
  selectionType = 'day'
) => {
  if (val === null || val === undefined) return null
  if (val instanceof Date) {
    return Number.isNaN(val.getTime()) ? null : val
  }
  const str = String(val).trim()
  if (selectionType === 'week') return parseWeekString(str)
  if (selectionType === 'quarter') return parseQuarterString(str)
  if (selectionType === 'month') return parseMonthString(str)
  if (selectionType === 'year') return parseYearString(str)

  const parsed = new Date(Date.parse(str))
  if (!Number.isNaN(parsed.getTime())) {
    return parsed
  }
  return null
}

export const parseDate = (
  dateString,
  locale = 'en-US',
  allowIncomplete = false,
  selectionType = 'day'
) => {
  if (!dateString || typeof dateString !== 'string') return null
  return parseDateStringOrDate(dateString, selectionType)
}

export const ensureDate = (val, selectionType = 'day') => {
  if (!val) return null
  if (val instanceof Date) {
    return Number.isNaN(val.getTime()) ? null : val
  }
  return parseDateStringOrDate(val, selectionType)
}

const chunkArray = (arr, size) => {
  const result = []
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size))
  }
  return result
}

const getDaysInMonthGrid = (year, month, firstDayOfWeek = 0) => {
  const firstDayIndex = new Date(year, month, 1).getDay()
  let prevMonthDaysCount =
    6 - (6 - firstDayIndex) - firstDayOfWeek
  if (firstDayOfWeek) {
    prevMonthDaysCount =
      prevMonthDaysCount < 0 ? 7 + prevMonthDaysCount : prevMonthDaysCount
  }

  const days = []
  for (let i = prevMonthDaysCount * -1; i < 0; i++) {
    days.push({
      date: new Date(year, month, i + 1),
      month: 'previous',
    })
  }

  const currentDaysTotal = new Date(year, month + 1, 0).getDate()
  for (let i = 1; i <= currentDaysTotal; i++) {
    days.push({
      date: new Date(year, month, i),
      month: 'current',
    })
  }

  const nextMonthTotal = 42 - days.length
  for (let i = 1; i <= nextMonthTotal; i++) {
    days.push({
      date: new Date(year, month + 1, i),
      month: 'next',
    })
  }

  const weeks = []
  days.forEach((dayObj, index) => {
    if (index % 7 === 0 || weeks.length === 0) {
      weeks.push({ week: { number: 0, year: 0 }, days: [] })
    }
    if ((index + 1) % 7 === 0) {
      const { weekNumber, year: wYear } = getISOWeekAndYear(dayObj.date)
      const currentWeek = weeks[weeks.length - 1]
      if (currentWeek) {
        currentWeek.week = { number: weekNumber, year: wYear }
      }
    }
    const currentWeek = weeks[weeks.length - 1]
    if (currentWeek) {
      currentWeek.days.push(dayObj)
    }
  })

  return weeks
}

const CCalendarNavigation = ({
  ariaNavNextMonthLabel = 'Next month',
  ariaNavNextYearLabel = 'Next year',
  ariaNavPrevMonthLabel = 'Previous month',
  ariaNavPrevYearLabel = 'Previous year',
  calendarDate,
  locale,
  navigation = true,
  navNextDoubleIcon,
  navNextIcon,
  navPrevDoubleIcon,
  navPrevIcon,
  navYearFirst = false,
  onMonthClick,
  onNavigationClick,
  onYearClick,
  view,
  ref,
}) => {
  return (
    <div className="calendar-nav" ref={ref}>
      {navigation && (
        <div className="calendar-nav-prev">
          <button
            type="button"
            className="calendar-nav-btn"
            aria-label={ariaNavPrevYearLabel}
            onClick={() => onNavigationClick?.('prev', true)}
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
              onClick={() => onNavigationClick?.('prev')}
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
            onClick={() => navigation && onMonthClick?.()}
          >
            {(() => {
              const vd = calendarDate instanceof Date && !Number.isNaN(calendarDate.getTime()) ? calendarDate : new Date()
              return vd.toLocaleDateString(locale, { month: 'long' })
            })()}
          </button>
        )}
        <button
          type="button"
          className="calendar-nav-btn"
          onClick={() => navigation && onYearClick?.()}
          {...(navYearFirst && { style: { order: -1 } })}
        >
          {(() => {
            const vd = calendarDate instanceof Date && !Number.isNaN(calendarDate.getTime()) ? calendarDate : new Date()
            return vd.toLocaleDateString(locale, { year: 'numeric' })
          })()}
        </button>
      </div>
      {navigation && (
        <div className="calendar-nav-next">
          {view === 'days' && (
            <button
              type="button"
              className="calendar-nav-btn"
              aria-label={ariaNavNextMonthLabel}
              onClick={() => onNavigationClick?.('next')}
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
            onClick={() => onNavigationClick?.('next', true)}
          >
            {navNextDoubleIcon ?? (
              <span className="calendar-nav-icon calendar-nav-icon-double-next" />
            )}
          </button>
        </div>
      )}
    </div>
  )
}

CCalendarNavigation.displayName = 'CCalendarNavigation'

const CCalendarPanel = ({
  calendarDate,
  dayFormat = 'numeric',
  disabledDates,
  endDate,
  firstDayOfWeek = 0,
  hoverEndDate,
  hoverStartDate,
  locale = 'default',
  maxDate,
  minDate,
  monthFormat = 'short',
  onDateClick,
  onDateHover,
  onDateLeave,
  renderDayCell,
  renderMonthCell,
  renderQuarterCell,
  renderYearCell,
  selectAdjacementDays = true,
  selectionType = 'day',
  showAdjacementDays = true,
  showWeekNumber = false,
  startDate,
  view = 'days',
  weekdayFormat = 2,
  weekNumbersLabel = 'Wk',
  yearFormat = 'numeric',
  ref,
}) => {
  const validDate =
    calendarDate instanceof Date && !Number.isNaN(calendarDate.getTime())
      ? calendarDate
      : new Date()
  const currentYear = validDate.getFullYear()
  const currentMonth = validDate.getMonth()

  const monthsMatrix = useMemo(() => {
    const months = Array.from({ length: 12 }, (_, i) =>
      new Date(2000, i, 1).toLocaleDateString(locale, { month: monthFormat })
    )
    return chunkArray(months, 3)
  }, [locale, monthFormat])

  const yearsMatrix = useMemo(() => {
    const years = Array.from({ length: 12 }, (_, i) => currentYear - 6 + i)
    return chunkArray(years, 3)
  }, [currentYear])

  const weeksGrid = useMemo(
    () => getDaysInMonthGrid(currentYear, currentMonth, firstDayOfWeek),
    [currentYear, currentMonth, firstDayOfWeek]
  )

  const isBetweenRange = (date, start, end) =>
    Boolean(start && end && date >= start && date <= end)

  const isSelectedDate = (date) =>
    Boolean(
      (startDate instanceof Date && isSameDay(date, startDate)) ||
        (endDate instanceof Date && isSameDay(date, endDate))
    )

  return (
    <table className="calendar-panel" ref={ref}>
      {view === 'days' && (
        <thead>
          <tr>
            {showWeekNumber && (
              <th className="calendar-cell week-number">{weekNumbersLabel}</th>
            )}
            {weeksGrid[0]?.days.map((item, idx) => (
              <th key={idx} className="calendar-cell">
                {typeof weekdayFormat === 'function'
                  ? weekdayFormat(item.date)
                  : typeof weekdayFormat === 'string'
                    ? item.date.toLocaleDateString(locale, { weekday: weekdayFormat })
                    : item.date
                        .toLocaleDateString(locale, { weekday: 'long' })
                        .slice(0, weekdayFormat)}
              </th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {view === 'days' &&
          weeksGrid.map((weekItem, wIdx) => (
            <tr key={wIdx}>
              {showWeekNumber && (
                <td className="calendar-cell week-number">
                  {weekItem.week.number}
                </td>
              )}
              {weekItem.days.map((dayItem, dIdx) => {
                const date = dayItem.date
                const isAdjacent = dayItem.month !== 'current'
                const isDisabled =
                  (!selectAdjacementDays && isAdjacent) ||
                  isDateDisabled(date, minDate, maxDate, disabledDates)
                const isSelected = isSelectedDate(date)
                const isInRange = isBetweenRange(date, startDate, endDate)
                const isHoverRange = isBetweenRange(
                  date,
                  startDate,
                  hoverEndDate ?? hoverStartDate
                )

                if (isAdjacent && !showAdjacementDays) {
                  return <td key={dIdx} className="calendar-cell empty" />
                }

                const isSelectable = !isDisabled && (selectionType !== 'day' || !isAdjacent || selectAdjacementDays)

                return (
                  <td
                    key={dIdx}
                    className={classNames('calendar-cell day', {
                      disabled: isDisabled,
                      adjacent: isAdjacent,
                      selected: isSelected,
                      range: isInRange,
                      'range-hover': isHoverRange,
                      today: isSameDay(date, new Date()),
                    })}
                    tabIndex={isSelectable ? 0 : -1}
                    aria-selected={isSelected}
                    onClick={() => isSelectable && onDateClick?.(date)}
                    onMouseEnter={() => isSelectable && onDateHover?.(date)}
                    onMouseLeave={() => isSelectable && onDateLeave?.()}
                  >
                    <div className="calendar-cell-inner">
                      {renderDayCell
                        ? renderDayCell(date, {
                            isDisabled,
                            isInCurrentMonth: !isAdjacent,
                            isInRange,
                            isSelected,
                          })
                        : typeof dayFormat === 'function'
                          ? dayFormat(date)
                          : date.toLocaleDateString(locale, { day: dayFormat })}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}

        {view === 'months' &&
          monthsMatrix.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((mName, cIdx) => {
                const monthIndex = rIdx * 3 + cIdx
                const mDate = new Date(currentYear, monthIndex, 1)
                const isSelected =
                  (startDate && isSameMonth(mDate, startDate)) ||
                  (endDate && isSameMonth(mDate, endDate))
                const isInRange = isBetweenRange(mDate, startDate, endDate)

                return (
                  <td
                    key={cIdx}
                    className={classNames('calendar-cell month', {
                      selected: isSelected,
                      range: isInRange,
                    })}
                    onClick={() => onDateClick?.(mDate)}
                  >
                    <div className="calendar-cell-inner">
                      {renderMonthCell
                        ? renderMonthCell(mDate, {
                            isDisabled: false,
                            isInRange,
                            isSelected,
                          })
                        : mName}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}

        {view === 'quarters' && (
          <tr>
            {Array.from({ length: 4 }, (_, qIdx) => {
              const qDate = new Date(currentYear, qIdx * 3, 1)
              const isSelected =
                (startDate && isSameQuarter(qDate, startDate)) ||
                (endDate && isSameQuarter(qDate, endDate))
              const isInRange = isBetweenRange(qDate, startDate, endDate)

              return (
                <td
                  key={qIdx}
                  className={classNames('calendar-cell quarters', {
                    selected: isSelected,
                    range: isInRange,
                  })}
                  onClick={() => onDateClick?.(qDate)}
                >
                  <div className="calendar-cell-inner">
                    {renderQuarterCell
                      ? renderQuarterCell(qDate, {
                          isDisabled: false,
                          isInRange,
                          isSelected,
                        })
                      : `Q${qIdx + 1}`}
                  </div>
                </td>
              )
            })}
          </tr>
        )}

        {view === 'years' &&
          yearsMatrix.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((yr, cIdx) => {
                const yDate = new Date(yr, 0, 1)
                const isSelected =
                  (startDate && isSameYear(yDate, startDate)) ||
                  (endDate && isSameYear(yDate, endDate))
                const isInRange = isBetweenRange(yDate, startDate, endDate)

                return (
                  <td
                    key={cIdx}
                    className={classNames('calendar-cell year', {
                      selected: isSelected,
                      range: isInRange,
                    })}
                    onClick={() => onDateClick?.(yDate)}
                  >
                    <div className="calendar-cell-inner">
                      {renderYearCell
                        ? renderYearCell(yDate, {
                            isDisabled: false,
                            isInRange,
                            isSelected,
                          })
                        : yDate.toLocaleDateString(locale, {
                            year: yearFormat,
                          })}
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

/**
 * CCalendar component.
 * Source: vanilla/react_dist/components/CCalendar.-g2DB1jy.js
 */
export const CCalendar = ({
  ariaNavNextMonthLabel = 'Next month',
  ariaNavNextYearLabel = 'Next year',
  ariaNavPrevMonthLabel = 'Previous month',
  ariaNavPrevYearLabel = 'Previous year',
  calendarDate,
  calendars = 1,
  className,
  dayFormat = 'numeric',
  disabledDates,
  endDate,
  firstDayOfWeek = 0,
  locale = 'default',
  maxDate,
  minDate,
  monthFormat = 'short',
  navigation = true,
  navNextDoubleIcon,
  navNextIcon,
  navPrevDoubleIcon,
  navPrevIcon,
  navYearFirst = false,
  onCalendarDateChange,
  onDateHover,
  onEndDateChange,
  onSelectEndChange,
  onStartDateChange,
  onViewChanged,
  range = false,
  renderDayCell,
  renderMonthCell,
  renderQuarterCell,
  renderYearCell,
  selectAdjacementDays = true,
  selectionType = 'day',
  showAdjacementDays = true,
  showWeekNumber = false,
  startDate,
  view = 'days',
  weekdayFormat = 2,
  weekNumbersLabel = 'Wk',
  yearFormat = 'numeric',
  ref,
  ...rest
}) => {
  const rootRef = useRef(null)
  const forkedRef = useForkedRef(ref, rootRef)

  const parsedCalendarDate = useMemo(
    () => ensureDate(calendarDate, selectionType),
    [calendarDate, selectionType]
  )
  const parsedStartDate = useMemo(
    () => ensureDate(startDate, selectionType),
    [startDate, selectionType]
  )
  const parsedEndDate = useMemo(
    () => ensureDate(endDate, selectionType),
    [endDate, selectionType]
  )
  const parsedMinDate = useMemo(
    () => ensureDate(minDate, selectionType),
    [minDate, selectionType]
  )
  const parsedMaxDate = useMemo(
    () => ensureDate(maxDate, selectionType),
    [maxDate, selectionType]
  )

  const getDefaultCalendarDate = useCallback(() => {
    let d = new Date()
    if (parsedMinDate && d < parsedMinDate) d = new Date(parsedMinDate)
    if (parsedMaxDate && d > parsedMaxDate) d = new Date(parsedMaxDate)
    return d
  }, [parsedMinDate, parsedMaxDate])

  const [activeDate, setActiveDate] = useState(() => {
    return (
      parsedCalendarDate ??
      parsedStartDate ??
      parsedEndDate ??
      getDefaultCalendarDate()
    )
  })

  useEffect(() => {
    if (calendarDate === null) {
      setActiveDate(getDefaultCalendarDate())
    } else if (parsedCalendarDate) {
      const isSame =
        activeDate instanceof Date &&
        parsedCalendarDate instanceof Date &&
        activeDate.getTime() === parsedCalendarDate.getTime()
      if (!isSame) {
        setActiveDate(parsedCalendarDate)
      }
    }
  }, [calendarDate, parsedCalendarDate])

  useEffect(() => {
    if (parsedStartDate && !calendarDate) {
      const isSame =
        activeDate instanceof Date &&
        parsedStartDate instanceof Date &&
        activeDate.getTime() === parsedStartDate.getTime()
      if (!isSame) {
        setActiveDate(parsedStartDate)
      }
    }
  }, [parsedStartDate, calendarDate])

  const getInitialView = () =>
    view ??
    {
      day: 'days',
      week: 'days',
      month: 'months',
      quarter: 'quarters',
      year: 'years',
    }[selectionType] ??
    'days'

  const [currentView, setCurrentView] = useState(getInitialView)

  useEffect(() => {
    if (view) {
      setCurrentView(view)
    } else if (selectionType) {
      const v =
        {
          day: 'days',
          week: 'days',
          month: 'months',
          quarter: 'quarters',
          year: 'years',
        }[selectionType] || 'days'
      setCurrentView(v)
    }
  }, [view, selectionType])

  const [hoverDate, setHoverDate] = useState(null)

  const setView = (newView) => {
    setCurrentView(newView)
    onViewChanged?.(newView)
  }

  const handleNavigationClick = (dir, isYear = false) => {
    const base =
      activeDate instanceof Date && !Number.isNaN(activeDate.getTime())
        ? activeDate
        : new Date()
    const next = new Date(base)
    if (isYear) {
      next.setFullYear(next.getFullYear() + (dir === 'next' ? 1 : -1))
    } else {
      next.setMonth(next.getMonth() + (dir === 'next' ? 1 : -1))
    }
    setActiveDate(next)
    onCalendarDateChange?.(next, currentView)
  }

  const handleDateClick = (date) => {
    const base =
      activeDate instanceof Date && !Number.isNaN(activeDate.getTime())
        ? activeDate
        : new Date()
    if (currentView === 'months') {
      const next = new Date(base)
      next.setMonth(date.getMonth())
      setActiveDate(next)
      setView('days')
      return
    }
    if (currentView === 'years') {
      const next = new Date(base)
      next.setFullYear(date.getFullYear())
      setActiveDate(next)
      setView('months')
      return
    }
    if (currentView === 'quarters') {
      const next = new Date(base)
      next.setMonth(date.getMonth())
      setActiveDate(next)
      setView('days')
      return
    }

    const formatted = formatDateValue(date, selectionType)
    if (!range) {
      onStartDateChange?.(formatted)
      return
    }

    if (!startDate || (startDate && endDate)) {
      onStartDateChange?.(formatted)
      onEndDateChange?.(null)
    } else if (startDate && !endDate) {
      const currentStart = parsedStartDate ?? new Date(startDate)
      if (date < currentStart) {
        onStartDateChange?.(formatted)
        onEndDateChange?.(startDate)
        onSelectEndChange?.(startDate)
      } else {
        onEndDateChange?.(formatted)
        onSelectEndChange?.(formatted)
      }
    }
  }

  return (
    <div
      className={classNames(
        'calendars',
        {
          [`select-${selectionType}`]: selectionType && currentView === 'days',
          'show-week-numbers': showWeekNumber,
        },
        className
      )}
      ref={forkedRef}
      {...rest}
    >
      {Array.from({ length: calendars }, (_, index) => {
        const base =
          activeDate instanceof Date && !Number.isNaN(activeDate.getTime())
            ? activeDate
            : new Date()
        const panelDate = new Date(base)
        if (currentView === 'years') {
          panelDate.setFullYear(panelDate.getFullYear() + index * 12)
        } else if (currentView === 'months') {
          panelDate.setFullYear(panelDate.getFullYear() + index)
        } else {
          panelDate.setMonth(panelDate.getMonth() + index)
        }
        return (
          <div
            key={index}
            className={classNames('calendar', currentView, {
              'date-picker-calendar': className?.includes('date-picker-calendars'),
            })}
          >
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
              view={currentView}
            />
            <CCalendarPanel
              calendarDate={panelDate}
              dayFormat={dayFormat}
              disabledDates={disabledDates}
              endDate={parsedEndDate}
              firstDayOfWeek={firstDayOfWeek}
              hoverEndDate={hoverDate}
              locale={locale}
              maxDate={parsedMaxDate}
              minDate={parsedMinDate}
              monthFormat={monthFormat}
              onDateClick={handleDateClick}
              onDateHover={(d) => {
                setHoverDate(d)
                onDateHover?.(d)
              }}
              onDateLeave={() => setHoverDate(null)}
              renderDayCell={renderDayCell}
              renderMonthCell={renderMonthCell}
              renderQuarterCell={renderQuarterCell}
              renderYearCell={renderYearCell}
              selectAdjacementDays={selectAdjacementDays}
              selectionType={selectionType}
              showAdjacementDays={showAdjacementDays}
              showWeekNumber={showWeekNumber}
              startDate={parsedStartDate}
              view={currentView}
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

CCalendar.displayName = 'CCalendar'

export { CCalendarNavigation, CCalendarPanel }
