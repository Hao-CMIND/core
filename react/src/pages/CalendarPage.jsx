/**
 * 日曆組件文檔與實體驗證頁面 (CalendarPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState, useEffect, useRef } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CCalendar } from '@/coreui/components/CCalendar.jsx'

const c = [
  'CCalendar',
  'd-flex justify-content-center',
  'border rounded',
  'en-US',
  'text-reset',
  'text-body-tertiary',
  'font-size: 0.75rem',
  'py-1',
  'calendars={2}',
  'locale="en-US"',
  `const disableWeekends = (date) => {\n  const day = date.getDay()\n  return day === 0 || day === 6\n}`,
  (post = '', pre = '', dir = '') =>
    `  <div className="${c[1]}"${dir ? ` ${dir}` : ''}>\n    <${c[0]}${pre ? ` ${pre}` : ''} className="${c[2]}"${post ? ` ${post}` : ''} />\n  </div>`,
  (attrs = '', dir = '') =>
    `  div.d-flex.justify-content-center${dir ? `(${dir})` : ''}\n    ${c[0]}.border.rounded${attrs ? `(${attrs})` : ''}`,
  (pre, post) =>
    `  <div className="${c[1]}">\n    <${c[0]}\n${pre ? `${pre}\n` : ''}      className="${c[2]}"\n${post}\n    />\n  </div>`,
  (pre, post) =>
    `  div.d-flex.justify-content-center\n    ${c[0]}.border.rounded(\n${pre ? `${pre}\n` : ''}${post}\n    )`,
  (extra = '', pre = '') =>
    `import React from 'react'${pre ? `\n${pre}` : ''}\nimport { ${c[0]} } from '@coreui/react'${extra ? `\n\n${extra}` : ''}`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return (\n${body}\n  )\n}`,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return pug\`\n${body}\n  \`\n}`
]

// example 8
const calendarDate8 = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)]
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)

// examples 9 & 10
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}
const specificDates = [new Date(2024, 10, 25), new Date(2024, 11, 4), new Date(2024, 11, 12)]

const demoItems = [
  {
    h2: ['example', 'Example'],
    h3: ['days', 'Days'],
    props: { locale: c[3], startDate: '2024/02/13' }
  },
  {
    h3: ['weeks', 'Weeks'],
    props: { locale: c[3], selectionType: 'week', showWeekNumber: true, startDate: '2024W15' }
  },
  {
    h3: ['months', 'Months'],
    props: { locale: c[3], selectionType: 'month', startDate: '2024-2' }
  },
  {
    h3: ['quarters', 'Quarters'],
    props: { locale: c[3], selectionType: 'quarter', startDate: '2024Q1' }
  },
  {
    h3: ['years', 'Years'],
    props: { locale: c[3], selectionType: 'year', startDate: '2024' }
  },
  {
    h2: ['multiple-calendar-panels', 'Multiple calendar panels'],
    props: { calendars: 2, locale: c[3] }
  },
  {
    h2: ['range-selection', 'Range selection'],
    props: {
      calendars: 2,
      endDate: '2022/09/08',
      locale: c[3],
      range: true,
      startDate: '2022/08/23'
    }
  },
  {
    h2: ['disabled-dates', 'Disabled dates'],
    props: {
      calendarDate: calendarDate8,
      calendars: 2,
      disabledDates,
      locale: c[3],
      maxDate,
      minDate,
      range: true
    }
  },
  {
    h3: ['disabling-weekends', 'Disabling weekends'],
    props: { calendars: 2, disabledDates: disableWeekends, locale: c[3], range: true }
  },
  {
    h3: ['combining-functions-and-specific-dates', 'Combining functions and specific dates'],
    props: {
      calendarDate: new Date(2024, 10, 1),
      calendars: 2,
      disabledDates: [disableWeekends, ...specificDates],
      locale: c[3],
      range: true
    }
  },
  {
    h2: ['non-english-locale', 'Non-english locale'],
    h3: ['auto', 'Auto'],
    props: {}
  },
  {
    h3: ['chinese', 'Chinese'],
    props: { locale: 'zh-CN' }
  },
  {
    h3: ['japanese', 'Japanese'],
    props: { locale: 'ja' }
  },
  {
    h3: ['korean', 'Korean'],
    props: { locale: 'ko' }
  },
  {
    h2: ['right-to-left-support', 'Right to left support'],
    h3: ['hebrew', 'Hebrew'],
    dir: 'rtl',
    props: { locale: 'he-IL' }
  },
  {
    h3: ['persian', 'Persian'],
    props: { locale: 'fa-IR' }
  }
]

const toISODate = (date) => date.toISOString().slice(0, 10)
const monthKey = (year, monthIndex) => `${year}-${String(monthIndex + 1).padStart(2, '0')}-01`
const yearKey = (year) => `${year}-01-01`

const getDateRangeForView = (date, view) => {
  const year = date.getFullYear()
  const month = date.getMonth()

  switch (view) {
    case 'months':
      return { startDate: new Date(year, 0, 1), endDate: new Date(year, 11, 31) }
    case 'years': {
      const startYear = Math.floor(year / 12) * 12
      return { startDate: new Date(startYear, 0, 1), endDate: new Date(startYear + 11, 11, 31) }
    }
    case 'days':
    default:
      return { startDate: new Date(year, month, 1), endDate: new Date(year, month + 2, 0) }
  }
}

const sc = [
  c[15](),
  c[15](
    `const calendarDate = new Date(2022, 2, 1)\nconst disabledDates = [\n  [new Date(2022, 2, 4), new Date(2022, 2, 7)],\n  new Date(2022, 2, 16),\n  new Date(2022, 3, 16),\n  [new Date(2022, 4, 2), new Date(2022, 4, 8)],\n]\nconst maxDate = new Date(2022, 5, 0)\nconst minDate = new Date(2022, 1, 1)`
  ),
  c[15](c[10]),
  c[15](
    `${c[10]}\n\nconst specificDates = [new Date(2024, 10, 25), new Date(2024, 11, 4), new Date(2024, 11, 12)]`
  ),
  `import React, { useState, useEffect } from 'react'\nimport { ${c[0]} } from '@coreui/react'`
]

const s = [
  `      ${c[9]}\n      selectionType="week"\n      showWeekNumber\n      startDate="2024W15"`,
  `      endDate="2022/09/08"\n      ${c[9]}\n      range\n      startDate="2022/08/23"`,
  `      calendarDate={calendarDate}\n      ${c[8]}`,
  `      disabledDates={disabledDates}\n      ${c[9]}\n      maxDate={maxDate}\n      minDate={minDate}\n      range`,
  `      disabledDates={disableWeekends}\n      ${c[9]}\n      range`,
  `      calendarDate={new Date(2024, 10, 1)}\n      ${c[8]}`,
  `      disabledDates={[disableWeekends, ...specificDates]}\n      ${c[9]}\n      range`
]

const ex = [
  [c[11](`${c[9]} startDate="2024/02/13"`), c[12](`${c[9]} startDate="2024/02/13"`), 0],
  [c[13]('', s[0]), c[14]('', s[0]), 0],
  [
    c[11](`${c[9]} selectionType="month" startDate="2024-2"`),
    c[12](`${c[9]} selectionType="month" startDate="2024-2"`),
    0
  ],
  [
    c[11](`${c[9]} selectionType="quarter" startDate="2024Q1"`),
    c[12](`${c[9]} selectionType="quarter" startDate="2024Q1"`),
    0
  ],
  [
    c[11](`${c[9]} selectionType="year" startDate="2024"`),
    c[12](`${c[9]} selectionType="year" startDate="2024"`),
    0
  ],
  [c[11](c[9], c[8]), c[12](`${c[8]} ${c[9]}`), 0],
  [c[13](`      ${c[8]}`, s[1]), c[14](`      ${c[8]}`, s[1]), 0],
  [c[13](s[2], s[3]), c[14](s[2], s[3]), 1],
  [c[13](`      ${c[8]}`, s[4]), c[14](`      ${c[8]}`, s[4]), 2],
  [c[13](s[5], s[6]), c[14](s[5], s[6]), 3],
  [c[11](), c[12](), 0],
  [c[11]('locale="zh-CN"'), c[12]('locale="zh-CN"'), 0],
  [c[11]('locale="ja"'), c[12]('locale="ja"'), 0],
  [c[11]('locale="ko"'), c[12]('locale="ko"'), 0],
  [c[11]('locale="he-IL"', '', 'dir="rtl"'), c[12]('locale="he-IL"', 'dir="rtl"'), 0],
  [c[11]('locale="fa-IR"'), c[12]('locale="fa-IR"'), 0],
  [
    `  <div className="${c[1]}">
    <${c[0]}
      calendarDate={calendarDate}
      calendars={2}
      className="${c[2]}"
      locale="${c[3]}"
      maxDate={new Date(2025, 11, 31)}
      minDate={new Date(2022, 0, 1)}
      range
      onCalendarDateChange={handleCalendarDateChange}
      renderDayCell={(date, { isInCurrentMonth, isSelected }) => (
        <div className="${c[7]}">
          <div>{date.toLocaleDateString('${c[3]}', { day: '2-digit' })}</div>
          <small
            className={isSelected ? '${c[4]}' : !isInCurrentMonth ? '${c[5]} opacity-75' : '${c[5]}'}
            style={{ fontSize: '0.75rem' }}
          >
            {dayPrices[date.toISOString().slice(0, 10)] ? \`$\${dayPrices[date.toISOString().slice(0, 10)]}\` : '-'}
          </small>
        </div>
      )}
      renderMonthCell={(date, { isSelected }) => {
        const key = \`\${date.getFullYear()}-\${String(date.getMonth() + 1).padStart(2, '0')}-01\`
        const r = monthRanges[key]
        return (
          <div className="${c[7]}">
            <div>{date.toLocaleDateString('${c[3]}', { month: 'short' })}</div>
            <small className={isSelected ? '${c[4]}' : '${c[5]}'} style={{ fontSize: '0.75rem' }}>
              {r ? \`$\${r.min}-$\${r.max}\` : '-'}
            </small>
          </div>
        )
      }}
      renderYearCell={(date, { isSelected }) => {
        const key = \`\${date.getFullYear()}-01-01\`
        const r = yearRanges[key]
        return (
          <div className="${c[7]}">
            <div>{date.getFullYear()}</div>
            <small className={isSelected ? '${c[4]}' : '${c[5]}'} style={{ fontSize: '0.75rem' }}>
              {r ? \`$\${r.min}-$\${r.max}\` : '-'}
            </small>
          </div>
        )
      }}
    />
  </div>`,
    `  div.d-flex.justify-content-center
    CCalendar.border.rounded(
      calendarDate=calendarDate
      calendars=2
      locale="${c[3]}"
      maxDate=new Date(2025, 11, 31)
      minDate=new Date(2022, 0, 1)
      range
      onCalendarDateChange=handleCalendarDateChange
      renderDayCell=(date, { isInCurrentMonth, isSelected }) => ( ... )
      renderMonthCell=(date, { isSelected }) => ( ... )
      renderYearCell=(date, { isSelected }) => ( ... )
    )`,
    4
  ]
].map(([h, p, i]) => [
  i === 4 ? c[18](h, sc[i]) : c[16](h, sc[i]),
  i === 4 ? c[19](p, sc[i]) : c[17](p, sc[i])
])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    props: [
      { name: 'ariaNavNextMonthLabel', type: 'string', default: "'Next month'", desc: '「下個月」按鈕的 aria-label。' },
      { name: 'ariaNavNextYearLabel', type: 'string', default: "'Next year'", desc: '「下一年」雙箭頭按鈕的 aria-label。' },
      { name: 'ariaNavPrevMonthLabel', type: 'string', default: "'Previous month'", desc: '「上個月」按鈕的 aria-label。' },
      { name: 'ariaNavPrevYearLabel', type: 'string', default: "'Previous year'", desc: '「上一年」雙箭頭按鈕的 aria-label。' },
      { name: 'calendarDate', type: 'Date | string | null', desc: '決定顯示哪個月份／年份的面板；未指定時依序使用 startDate、今天（會被 minDate／maxDate 限縮）。設為 null 會回到預設日期。字串依 selectionType 解析。' },
      { name: 'calendars', type: 'number', default: '1', desc: '並排顯示的月曆面板數量，第 N 個面板顯示 calendarDate 之後第 N 個月（月份檢視為年、年份檢視為 12 年）。' },
      { name: 'className', type: 'string', desc: '自訂根元素 class。' },
      { name: 'dayFormat', type: "'numeric' | '2-digit' | ((date: Date) => string | number)", default: "'numeric'", desc: '日期儲存格的顯示格式；傳入函式時以回傳值作為儲存格內容。有使用 renderDayCell 時以此為主。' },
      { name: 'disabledDates', type: 'Date | Array<Date | [Date, Date] | ((date: Date) => boolean)> | ((date: Date) => boolean)', desc: '停用的日期：單一日期、日期區間 [起, 迄]、判斷函式，或由上述項目組成的陣列。被停用的日期（以及整週／月／季／年全部被停用者）無法選取；範圍選取時若起訖之間含停用日，選取會被清空。' },
      { name: 'endDate', type: 'Date | string | null', desc: '範圍選取的結束日期。字串依 selectionType 解析；改變此 prop 會同步內部狀態並觸發 onEndDateChange。' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: '每週起始日，0 為週日、1 為週一，依此類推。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '月份、星期、年份與 title／aria-label 使用的語系（BCP 47，例如 \'en-US\'、\'zh-TW\'）。' },
      { name: 'maxDate', type: 'Date | string | null', desc: '可選取的最大日期，超過者停用。字串依 selectionType 解析。' },
      { name: 'minDate', type: 'Date | string | null', desc: '可選取的最小日期，早於者停用。字串依 selectionType 解析。' },
      { name: 'monthFormat', type: "'long' | 'narrow' | 'short' | 'numeric' | '2-digit'", default: "'short'", desc: '月份檢視中月份儲存格的顯示格式。' },
      { name: 'navigation', type: 'boolean', default: 'true', desc: '是否顯示上一個／下一個月與上一年／下一年按鈕，並允許點擊標題的月份／年份切換至月份／年份檢視；設為 false 時兩者皆停用。' },
      { name: 'navNextDoubleIcon', type: 'ReactNode', desc: '取代「下一年」雙箭頭按鈕的圖示。' },
      { name: 'navNextIcon', type: 'ReactNode', desc: '取代「下個月」按鈕的圖示。' },
      { name: 'navPrevDoubleIcon', type: 'ReactNode', desc: '取代「上一年」雙箭頭按鈕的圖示。' },
      { name: 'navPrevIcon', type: 'ReactNode', desc: '取代「上個月」按鈕的圖示。' },
      { name: 'navYearFirst', type: 'boolean', default: 'false', desc: '標題列的年份顯示在月份之前。' },
      { name: 'range', type: 'boolean', default: 'false', desc: '啟用範圍選取：第一次點擊設定 startDate，第二次點擊設定 endDate。' },
      { name: 'renderDayCell', type: '(date: Date, options: { isDisabled: boolean, isInCurrentMonth: boolean, isInRange: boolean, isSelected: boolean }) => ReactNode', desc: '自訂日檢視的日期儲存格內容渲染函式。' },
      { name: 'renderMonthCell', type: '(date: Date, options: { isDisabled: boolean, isInRange: boolean, isSelected: boolean }) => ReactNode', desc: '自訂月份檢視的儲存格內容渲染函式。' },
      { name: 'renderQuarterCell', type: '(date: Date, options: { isDisabled: boolean, isInRange: boolean, isSelected: boolean }) => ReactNode', desc: '自訂季檢視的儲存格內容渲染函式。' },
      { name: 'renderYearCell', type: '(date: Date, options: { isDisabled: boolean, isInRange: boolean, isSelected: boolean }) => ReactNode', desc: '自訂年份檢視的儲存格內容渲染函式。' },
      { name: 'selectAdjacementDays', type: 'boolean', default: 'false', desc: '是否允許點選並聚焦上個月／下個月的相鄰日期（需搭配 showAdjacementDays）。' },
      { name: 'selectEndDate', type: 'boolean', default: 'false', desc: '範圍選取時，下一次點擊是否設定結束日期（true）而非開始日期。內部選取過程會自行切換並透過 onSelectEndChange 通知。' },
      { name: 'selectionType', type: "'day' | 'week' | 'month' | 'quarter' | 'year'", default: "'day'", desc: '選取單位，同時決定初始檢視（日／月／季／年）以及 startDate／endDate 事件的值格式。' },
      { name: 'showAdjacementDays', type: 'boolean', default: 'true', desc: '是否顯示上個月／下個月的相鄰日期；設為 false 則該格留空。' },
      { name: 'showWeekNumber', type: 'boolean', default: 'false', desc: '日檢視左側顯示週次欄（ISO 週次）。' },
      { name: 'startDate', type: 'Date | string | null', desc: '選取的開始日期（單選時即為選取值）。字串依 selectionType 解析；改變此 prop 會同步內部狀態並觸發 onStartDateChange。' },
      { name: 'view', type: "'days' | 'months' | 'quarters' | 'years'", default: "'days'", desc: '目前的日曆檢視模式。' },
      { name: 'weekdayFormat', type: "'long' | 'narrow' | 'short' | number | ((date: Date) => string)", default: '2', desc: '星期標題的格式：字串為 Intl 的 weekday 樣式；數字為取完整星期名稱的前 N 個字元；函式以回傳值作為內容。' },
      { name: 'weekNumbersLabel', type: 'string', desc: '週次欄標題儲存格的文字（需 showWeekNumber）。' },
      { name: 'yearFormat', type: "'numeric' | '2-digit'", default: "'numeric'", desc: '標題列與年份檢視中年份的顯示格式。' }
    ],
    events: [
      { name: 'onStartDateChange', args: '(date: Date | string | null)', desc: 'startDate 改變時觸發（包含使用者選取，以及 startDate prop 被更新時）。selectionType 為 day 時傳出 Date；week／month／quarter／year 分別傳出 \'2024W15\'、\'2024-02\'、\'2024Q1\'、\'2024\' 格式的字串；清空為 null。' },
      { name: 'onEndDateChange', args: '(date: Date | string | null)', desc: 'endDate 改變時觸發，值格式同 onStartDateChange。' },
      { name: 'onCalendarDateChange', args: "(date: Date, view: 'days' | 'months' | 'quarters' | 'years')", desc: '使用者透過導覽按鈕、鍵盤或切換檢視使顯示的月份／年份改變時觸發，傳出新的面板日期與目前檢視。' },
      { name: 'onDateHover', args: '(date: Date | string | null)', desc: '滑鼠移入或聚焦可選取的日期時傳出該日期（格式同 onStartDateChange），移出或失焦時傳出 null。' },
      { name: 'onSelectEndChange', args: '(selectingEnd: boolean)', desc: '範圍選取時，「下一次點擊是否設定結束日期」改變時觸發。' },
      { name: 'onViewChanged', args: "(view: 'days' | 'months' | 'quarters' | 'years')", desc: '日曆檢視模式變更時觸發。' }
    ]
  }
]

export function CalendarPage() {
  const [calendarDate17, setCalendarDate17] = useState(new Date(2025, 0, 1))
  const [dayPrices, setDayPrices] = useState({
    '2025-01-01': 120,
    '2025-01-02': 110,
    '2025-01-03': 135,
    '2025-01-04': 150,
    '2025-01-05': 99,
    '2025-01-06': 105,
    '2025-01-07': 115,
    '2025-01-08': 125,
    '2025-01-09': 140,
    '2025-01-10': 160,
    '2025-01-11': 175,
    '2025-01-12': 110,
    '2025-01-13': 105,
    '2025-01-14': 115,
    '2025-01-15': 120
  })
  const [monthRanges, setMonthRanges] = useState({
    '2025-01-01': { min: 99, max: 175 },
    '2025-02-01': { min: 89, max: 150 },
    '2025-03-01': { min: 95, max: 165 }
  })
  const [yearRanges, setYearRanges] = useState({
    '2025-01-01': { min: 89, max: 220 }
  })

  const fetchedKeys = useRef(new Set())
  const inFlightKeys = useRef(new Set())

  const fetchPricingData = async (startDate, endDate, view, limit = 400) => {
    const start = toISODate(startDate)
    const end = toISODate(endDate)
    const requestKey = `${view}:${start}:${end}:${limit}`

    if (fetchedKeys.current.has(requestKey) || inFlightKeys.current.has(requestKey)) {
      return
    }

    inFlightKeys.current.add(requestKey)

    try {
      const response = await fetch(
        `https://apitest.coreui.io/demos/daily-rates.php?start_date=${start}&end_date=${end}&view=${view}&limit=${limit}`
      )
      const data = await response.json()

      fetchedKeys.current.add(requestKey)

      if (view === 'days') {
        setDayPrices((prev) => ({ ...prev, ...data }))
        return
      }

      if (view === 'months') {
        setMonthRanges((prev) => ({ ...prev, ...data }))
        return
      }

      setYearRanges((prev) => ({ ...prev, ...data }))
    } catch {
      // Fallback to static prices on fetch error
    } finally {
      inFlightKeys.current.delete(requestKey)
    }
  }

  const requestFor = async (date, view) => {
    const { startDate, endDate } = getDateRangeForView(date, view)
    await fetchPricingData(startDate, endDate, view)
  }

  const handleCalendarDateChange = async (date, view = 'days') => {
    setCalendarDate17(date)
    await requestFor(date, view)
  }

  useEffect(() => {
    requestFor(calendarDate17, 'days')
  }, [])

  return (
    <>
      {demoItems.map((item, i) => (
        <React.Fragment key={i}>
          {item.h2 && <h2 id={item.h2[0]}>{item.h2[1]}</h2>}
          {item.h3 && <h3 id={item.h3[0]}>{item.h3[1]}</h3>}
          <TestDocCard code={ex[i][0]} jsxCode={ex[i][0]} pugCode={ex[i][1]}>
            <div className={c[1]} dir={item.dir}>
              <CCalendar className={c[2]} {...item.props} />
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <h2 id="custom-cell-rendering">Custom cell rendering</h2>
      <h3 id="pricing-calendar-with-custom-cells">Pricing calendar with custom cells</h3>
      <TestDocCard code={ex[16][0]} jsxCode={ex[16][0]} pugCode={ex[16][1]}>
        <div className={c[1]}>
          <CCalendar
            calendarDate={calendarDate17}
            calendars={2}
            className={c[2]}
            locale={c[3]}
            maxDate={new Date(2025, 11, 31)}
            minDate={new Date(2022, 0, 1)}
            range
            onCalendarDateChange={handleCalendarDateChange}
            renderDayCell={(date, { isInCurrentMonth, isSelected }) => {
              const inMonth = isInCurrentMonth ?? true
              const isValid = date instanceof Date && !Number.isNaN(date.getTime())
              const iso = isValid ? toISODate(date) : ''
              const price = iso ? dayPrices[iso] : null
              return (
                <div className={c[7]}>
                  <div>{isValid ? date.toLocaleDateString(c[3], { day: '2-digit' }) : ''}</div>
                  <small
                    className={
                      isSelected ? c[4] : !inMonth ? `${c[5]} opacity-75` : c[5]
                    }
                    style={{ fontSize: '0.75rem' }}
                  >
                    {price ? `${price}` : '-'}
                  </small>
                </div>
              )
            }}
            renderMonthCell={(date, { isSelected }) => {
              const isValid = date instanceof Date && !Number.isNaN(date.getTime())
              const key = isValid ? monthKey(date.getFullYear(), date.getMonth()) : ''
              const r = key ? monthRanges[key] : null
              return (
                <div className={c[7]}>
                  <div>{isValid ? date.toLocaleDateString(c[3], { month: 'short' }) : ''}</div>
                  <small className={isSelected ? c[4] : c[5]} style={{ fontSize: '0.75rem' }}>
                    {r ? `${r.min}-${r.max}` : '-'}
                  </small>
                </div>
              )
            }}
            renderYearCell={(date, { isSelected }) => {
              const isValid = date instanceof Date && !Number.isNaN(date.getTime())
              const key = isValid ? yearKey(date.getFullYear()) : ''
              const r = key ? yearRanges[key] : null
              return (
                <div className={c[7]}>
                  <div>{isValid ? date.getFullYear() : ''}</div>
                  <small className={isSelected ? c[4] : c[5]} style={{ fontSize: '0.75rem' }}>
                    {r ? `${r.min}-${r.max}` : '-'}
                  </small>
                </div>
              )
            }}
          />
        </div>
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default CalendarPage
