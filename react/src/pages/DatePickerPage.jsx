/**
 * 日期選擇器組件文檔與實體驗證頁面 (DatePickerPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState, useRef } from 'react'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CDatePicker } from '@/coreui/components/CDatePicker.jsx'

const c = [
  'CDatePicker',
  'row',
  ['col-sm-6 col-lg-5 mb-3 mb-sm-0', 'col-sm-6 col-lg-5'],
  'en-US',
  'col-lg-4',
  'Date',
  '2022/2/16',
  'col-lg-6',
  'col-lg-5',
  'es-ES',
  'Date picker',
  'Selector de fechas',
  'Seleccionar fecha',
  'Date range',
  (extra = '', pre = '') =>
    `import React from 'react'${pre ? `\n${pre}` : ''}\nimport { ${c[0]} } from '@coreui/react'${extra ? `\n\n${extra}` : ''}`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return (\n${body}\n  )\n}`,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return pug\`\n${body}\n  \`\n}`,
  (date, attrs) => {
    const isArr = Array.isArray(attrs)
    const a1 = isArr ? attrs.join(' ') : attrs
    const h2 = isArr
      ? `<${c[0]}\n        date="${date}"\n        ${attrs.join('\n        ')}\n      />`
      : `<${c[0]} date="${date}" ${attrs} />`
    const p2 = isArr
      ? `${c[0]}(\n        date="${date}"\n        ${attrs.join('\n        ')}\n      )`
      : `${c[0]}(date="${date}" ${attrs})`
    return [
      `  <div className="${c[1]}">\n    <div className="${c[2][0]}">\n      <${c[0]} ${a1} />\n    </div>\n    <div className="${c[2][1]}">\n      ${h2}\n    </div>\n  </div>`,
      `  div.${c[1]}\n    div.${c[2][0].replaceAll(' ', '.')}\n      ${c[0]}(${a1})\n    div.${c[2][1].replaceAll(' ', '.')}\n      ${p2}`
    ]
  },
  (attrs = '', col = c[4], rtl = false) => {
    const isArr = Array.isArray(attrs)
    const hInner = isArr
      ? `<${c[0]}\n        ${attrs.join('\n        ')}\n      />`
      : `<${c[0]}${attrs ? ` ${attrs}` : ''} />`
    const pInner = isArr
      ? `${c[0]}(\n        ${attrs.join('\n        ')}\n      )`
      : `${c[0]}${attrs ? `(${attrs})` : ''}`
    return [
      `  <div className="${c[1]}"${rtl ? ' dir="rtl"' : ''}>\n    <div className="${col}">\n      ${hInner}\n    </div>\n  </div>`,
      `  div.${c[1]}${rtl ? '(dir="rtl")' : ''}\n    div.${col}\n      ${pInner}`
    ]
  },
  (col, c1h, c2h, c1p = c1h, c2p = c2h) => [
    `  <div className="${c[1]}">\n    <div className="${col}">\n      <${c[0]}\n        ${c1h.join('\n        ')}\n      />\n    </div>\n    <div className="${col}">\n      <${c[0]}\n        ${c2h.join('\n        ')}\n      />\n    </div>\n  </div>`,
    `  div.${c[1]}\n    div.${col}\n      ${c[0]}(\n        ${c1p.join('\n        ')}\n      )\n    div.${col}\n      ${c[0]}(\n        ${c2p.join('\n        ')}\n      )`
  ],
  (fmt) => `inputDateParse={(date) => parse(date, '${fmt}', new Date())}`,
  (fmt) => `inputDateFormat={(date) => format(new Date(date), '${fmt}')}`,
  (fmt) => `inputDateParse={(date) => parse(date, '${fmt}', new Date(), { locale: es })}`,
  (fmt) => `inputDateFormat={(date) => format(new Date(date), '${fmt}', { locale: es })}`
]

const withPickers = [
  { id: 'with-timepicker', title: 'With timepicker', ex: 2, date: '2023/03/15 02:22:13 PM', timepicker: true },
  { id: 'with-footer', title: 'With footer', ex: 3, date: c[6], footer: true }
]

const unitPickers = [
  { id: 'weeks', title: 'Weeks', ex: 4, date: '2025W07', label: 'Week Picker', type: 'week', week: true },
  { id: 'months', title: 'Months', ex: 5, date: '2022-08', label: 'Month Picker', type: 'month' },
  { id: 'quarters', title: 'Quarters', ex: 6, date: '2025Q1', label: 'Quarter Picker', type: 'quarter' },
  { id: 'years', title: 'Years', ex: 7, date: '2022', label: 'Year Picker', type: 'year' }
]

const sizes = [
  { row: 'row mb-4', col: c[7], size: 'lg' },
  { row: c[1], col: c[4], size: 'sm' }
]

const previews = [
  { col: 'col-sm-6 mb-3 mb-sm-0', label: 'With preview (default)', preview: true },
  { col: 'col-sm-6', label: 'Without preview', preview: false }
]

const localePickers = [
  { id: 'auto', title: 'Auto', ex: 14 },
  { id: 'chinese', title: 'Chinese', ex: 15, placeholder: '入住日期', locale: 'zh-CN' },
  { id: 'japanese', title: 'Japanese', ex: 16, placeholder: '日付を選択', locale: 'ja' },
  { id: 'korean', title: 'Korean', ex: 17, placeholder: '날짜 선택', locale: 'ko' }
]

const rtlPickers = [
  { id: 'hebrew', title: 'Hebrew', ex: 18, placeholder: 'בחר תאריך', locale: 'he-IL' },
  { id: 'persian', title: 'Persian', ex: 19, placeholder: 'تاریخ شروع', locale: 'fa-IR' }
]

const customFormats = [
  {
    ex: 21,
    colClass: c[4],
    date: '2022/08/17',
    cols: [
      {
        label: c[10],
        locale: c[3],
        parse: (date) => parse(date, 'MMMM dd, yyyy', new Date()),
        format: (date) => format(new Date(date), 'MMMM dd, yyyy')
      },
      {
        label: c[11],
        locale: c[9],
        placeholder: c[12],
        parse: (date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es }),
        format: (date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })
      }
    ]
  },
  {
    id: 'custom-formats-with-timepicker',
    title: 'With timepicker',
    ex: 22,
    colClass: c[8],
    date: '2022/08/03 02:34:17 AM',
    timepicker: true,
    cols: [
      {
        label: c[10],
        locale: c[3],
        parse: (date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date()),
        format: (date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')
      },
      {
        label: c[11],
        locale: c[9],
        placeholder: c[12],
        parse: (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es }),
        format: (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })
      }
    ]
  },
  {
    id: 'custom-formats-weeks',
    title: 'Weeks',
    ex: 23,
    colClass: c[7],
    date: '2022W10',
    type: 'week',
    week: true,
    cols: [
      {
        label: c[10],
        locale: c[3],
        parse: (date) => parse(date, 'Io RRRR', new Date(), { useAdditionalWeekYearTokens: true }),
        format: (date) => format(new Date(date), 'Io RRRR')
      },
      {
        label: c[11],
        locale: c[9],
        parse: (date) => parse(date, 'Io RRRR', new Date(), { locale: es, useAdditionalWeekYearTokens: true }),
        format: (date) => format(new Date(date), 'Io RRRR', { locale: es })
      }
    ]
  },
  {
    id: 'custom-formats-months',
    title: 'Months',
    ex: 24,
    colClass: c[7],
    date: '2022-08',
    type: 'month',
    cols: [
      {
        label: c[13],
        locale: c[3],
        parse: (date) => parse(date, 'MMM yyyy', new Date()),
        format: (date) => format(new Date(date), 'MMM yyyy')
      },
      {
        label: c[11],
        locale: c[9],
        parse: (date) => parse(date, 'MMM yyyy', new Date(), { locale: es }),
        format: (date) => format(new Date(date), 'MMM yyyy', { locale: es })
      }
    ]
  },
  {
    id: 'custom-formats-years',
    title: 'Years',
    ex: 25,
    colClass: c[7],
    date: '2022',
    type: 'year',
    cols: [
      {
        label: c[13],
        locale: c[3],
        parse: (date) => parse(date, 'yy', new Date()),
        format: (date) => format(new Date(date), 'yy')
      },
      {
        label: c[11],
        locale: c[9],
        parse: (date) => parse(date, 'yy', new Date(), { locale: es }),
        format: (date) => format(new Date(date), 'yy', { locale: es })
      }
    ]
  }
]

// example 13
const calendarDate = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)]
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)

// example 14
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}

const sc = [
  c[14](),
  `import React, { useState } from 'react'\nimport { ${c[0]} } from '@coreui/react'`,
  c[14](
    `const calendarDate = new Date(2022, 2, 1)\nconst disabledDates = [\n  [new Date(2022, 2, 4), new Date(2022, 2, 7)],\n  new Date(2022, 2, 16),\n  new Date(2022, 3, 16),\n  [new Date(2022, 4, 2), new Date(2022, 4, 8)],\n]\nconst maxDate = new Date(2022, 5, 0)\nconst minDate = new Date(2022, 1, 1)`
  ),
  c[14](
    `const disableWeekends = (date) => {\n  const day = date.getDay()\n  return day === 0 || day === 6\n}`
  ),
  `import React, { useRef } from 'react'\nimport { ${c[0]} } from '@coreui/react'`,
  `import React from 'react'\nimport { ${c[0]} } from '@coreui/react'\nimport { format, parse } from 'date-fns'\nimport { es } from 'date-fns/locale'`
]

const ex23Base = ['date="2022/08/03 02:34:17 AM"', `locale="${c[3]}"`, 'timepicker']
const ex24Tail = ['selectionType="week"', 'showWeekNumber']

const ex = [
  c[19](c[6], `label="${c[5]}" locale="${c[3]}"`),
  [
    `  <div className="row mb-3">\n    <div className="${c[7]}">\n      <${c[0]} date={vDate} onDateChange={setVDate} label="${c[5]}" locale="${c[3]}" />\n    </div>\n  </div>\n  <div>{vDate && vDate.toLocaleDateString([], options)}</div>`,
    `  div.row.mb-3\n    div.${c[7]}\n      ${c[0]}(date=vDate onDateChange=setVDate label="${c[5]}" locale="${c[3]}")\n  div {vDate && vDate.toLocaleDateString([], options)}`
  ],
  c[19]('2023/03/15 02:22:13 PM', [`locale="${c[3]}"`, 'timepicker']),
  c[19](c[6], [`footer`, `locale="${c[3]}"`]),
  c[19]('2025W07', [`label="Week Picker"`, `locale="${c[3]}"`, `selectionType="week"`, `showWeekNumber`]),
  c[19]('2022-08', [`label="Month Picker"`, `locale="${c[3]}"`, `selectionType="month"`]),
  c[19]('2025Q1', [`label="Quarter Picker"`, `locale="${c[3]}"`, `selectionType="quarter"`]),
  c[19]('2022', [`label="Year Picker"`, `locale="${c[3]}"`, `selectionType="year"`]),
  [
    `  <div className="row mb-4">\n    <div className="${c[7]}">\n      <${c[0]} locale="${c[3]}" size="lg" />\n    </div>\n  </div>\n  <div className="${c[1]}">\n    <div className="${c[4]}">\n      <${c[0]} locale="${c[3]}" size="sm" />\n    </div>\n  </div>`,
    `  div.row.mb-4\n    div.${c[7]}\n      ${c[0]}(locale="${c[3]}" size="lg")\n  div.${c[1]}\n    div.${c[4]}\n      ${c[0]}(locale="${c[3]}" size="sm")`
  ],
  c[20](`disabled locale="${c[3]}"`),
  c[20](`inputReadOnly locale="${c[3]}"`),
  [
    `  <div className="${c[1]}">\n    <div className="col-sm-6 mb-3 mb-sm-0">\n      <${c[0]} label="With preview (default)" locale="${c[3]}" />\n    </div>\n    <div className="col-sm-6">\n      <${c[0]} label="Without preview" locale="${c[3]}" previewDateOnHover={false} />\n    </div>\n  </div>`,
    `  div.${c[1]}\n    div.col-sm-6.mb-3.mb-sm-0\n      ${c[0]}(label="With preview (default)" locale="${c[3]}")\n    div.col-sm-6\n      ${c[0]}(label="Without preview" locale="${c[3]}" previewDateOnHover={false})`
  ],
  c[20]([
    'calendarDate={calendarDate}',
    'disabledDates={disabledDates}',
    `locale="${c[3]}"`,
    'maxDate={maxDate}',
    'minDate={minDate}'
  ]),
  c[20](`disabledDates={disableWeekends} locale="${c[3]}"`, c[8]),
  c[20](),
  c[20](`placeholder="入住日期" locale="zh-CN"`),
  c[20](`placeholder="日付を選択" locale="ja"`),
  c[20](`placeholder="날짜 선택" locale="ko"`),
  c[20](`placeholder="בחר תאריך" locale="he-IL"`, c[4], true),
  c[20](`placeholder="تاریخ شروع" locale="fa-IR"`, c[4], true),
  [
    `  <div ref={containerRef}>\n    <${c[0]} container={containerRef.current} locale="${c[3]}" />\n  </div>`,
    `  div(ref=containerRef)\n    ${c[0]}(container=containerRef.current locale="${c[3]}")`
  ],
  c[21](
    c[4],
    ['date="2022/08/17"', `label="${c[10]}"`, `locale="${c[3]}"`, c[22]('MMMM dd, yyyy'), c[23]('MMMM dd, yyyy')],
    ['date="2022/08/17"', `label="${c[11]}"`, `locale="${c[9]}"`, `placeholder="${c[12]}"`, c[24]('yyyy MMMM dd'), c[25]('yyyy MMMM dd')]
  ),
  c[21](
    c[8],
    [...ex23Base, `label="${c[10]}"`, c[22]('MMM dd, yyyy h:mm:ss a'), c[23]('MMM dd, yyyy h:mm:ss a')],
    [...ex23Base, `label="${c[11]}"`, `locale="${c[9]}"`, `placeholder="${c[12]}"`, c[24]('yyyy MMM dd h:mm:ss a'), c[25]('yyyy MMM dd h:mm:ss a')]
  ),
  c[21](
    c[7],
    ['date="2022W10"', `label="${c[10]}"`, `locale="${c[3]}"`, c[22]('Io RRRR'), c[23]('Io RRRR'), ...ex24Tail],
    ['date="2022W10"', `label="${c[11]}"`, `locale="${c[9]}"`, c[24]('Io RRRR'), c[25]('Io RRRR'), ...ex24Tail]
  ),
  c[21](
    c[7],
    ['date="2022-08"', `label="${c[13]}"`, `locale="${c[3]}"`, c[22]('MMM yyyy'), c[23]('MMM yyyy'), 'selectionType="month"'],
    ['date="2022-08"', `label="${c[11]}"`, `locale="${c[9]}"`, c[24]('MMM yyyy'), c[25]('MMM yyyy'), 'selectionType="month"']
  ),
  c[21](
    c[7],
    ['date="2022"', `label="${c[13]}"`, `locale="${c[3]}"`, c[22]('yy'), c[23]('yy'), 'selectionType="year"'],
    ['date="2022"', `label="${c[11]}"`, `locale="${c[9]}"`, c[24]('yy'), c[25]('yy'), 'selectionType="year"']
  )
].map(([h, p], i) => {
  const scIdx = i === 1 ? 1 : i === 12 ? 2 : i === 13 ? 3 : i === 20 ? 4 : i >= 21 ? 5 : 0
  const isState = i === 1 || i === 20
  return [
    isState ? c[17](h, sc[scIdx]) : c[15](h, sc[scIdx]),
    isState ? c[18](p, sc[scIdx]) : c[16](p, sc[scIdx])
  ]
})

// ---- API ----
const apiItems = [
  {
    name: c[0],
    note: 'CDatePicker 內部以單日模式（range: false、calendars: 1）渲染 CDateRangePicker，再由它組合 CPicker（下拉容器）、CCalendar（月曆）與 CTimePicker。宣告的 props 會整批轉傳。',
    props: [
      { name: 'ariaNavNextMonthLabel', type: 'string', default: "'Next month'", desc: '月曆「下個月」按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavNextYearLabel', type: 'string', default: "'Next year'", desc: '月曆「下一年」雙箭頭按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavPrevMonthLabel', type: 'string', default: "'Previous month'", desc: '月曆「上個月」按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavPrevYearLabel', type: 'string', default: "'Previous year'", desc: '月曆「上一年」雙箭頭按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'calendarDate', type: 'Date | string', desc: '月曆初始顯示的月份／年份；未指定時使用 date，再未指定則為今天。之後單獨變更此 prop 不會移動月曆。' },
      { name: 'cancelButton', type: 'boolean | ReactNode', default: "'Cancel'", desc: '頁尾「取消」按鈕：傳字串／節點作為按鈕文字、false 隱藏；點擊後還原為開啟時的日期並關閉。' },
      { name: 'cancelButtonColor', type: 'string', default: "'primary'", desc: '「取消」按鈕的顏色。' },
      { name: 'cancelButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '「取消」按鈕的尺寸。' },
      { name: 'cancelButtonVariant', type: "'ghost' | 'outline'", default: "'ghost'", desc: '「取消」按鈕的樣式變體。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '已選取日期時，在輸入框右側顯示清除按鈕；點擊後清空日期並傳出 null。' },
      { name: 'closeOnSelect', type: 'boolean', default: 'true', desc: '選取日期後是否自動關閉下拉；啟用 footer 或 timepicker 時不會自動關閉。' },
      { name: 'confirmButton', type: 'boolean | ReactNode', default: "'OK'", desc: '頁尾「確認」按鈕：傳字串／節點作為按鈕文字、false 隱藏；點擊後關閉下拉。' },
      { name: 'confirmButtonColor', type: 'string', default: "'primary'", desc: '「確認」按鈕的顏色。' },
      { name: 'confirmButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '「確認」按鈕的尺寸。' },
      { name: 'confirmButtonVariant', type: "'ghost' | 'outline'", desc: '「確認」按鈕的樣式變體；未指定時為實心按鈕。' },
      { name: 'container', type: "'dropdown' | 'inline' | string | HTMLElement | (() => HTMLElement)", default: "'dropdown'", desc: '月曆的呈現方式：\'dropdown\' 以下拉面板呈現；\'inline\' 只顯示月曆本體並內嵌在頁面；其他值作為 portal 目標容器。' },
      { name: 'date', type: 'Date | string', desc: '目前選取的日期。字串依 selectionType 解析，例如 day 為語系日期字串、week 為 \'2024W15\'、month 為 \'2024-02\'、quarter 為 \'2024Q1\'、year 為 \'2024\'。' },
      { name: 'dayFormat', type: "'numeric' | '2-digit' | ((date: Date) => string | number)", default: "'numeric'", desc: '日期儲存格的顯示格式；傳入函式時以回傳值作為儲存格內容。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用輸入框與下拉切換。' },
      { name: 'disabledDates', type: 'Date | Array<Date | [Date, Date] | ((date: Date) => boolean)> | ((date: Date) => boolean)', desc: '停用的日期：單一日期、日期區間 [起, 迄]、判斷函式，或由上述項目組成的陣列；被停用的日期無法點選。' },
      { name: 'feedback', type: 'ReactNode', desc: '驗證回饋文字，不分有效／無效狀態皆顯示。' },
      { name: 'feedbackInvalid', type: 'ReactNode', desc: '無效狀態（invalid）下顯示的回饋文字。' },
      { name: 'feedbackValid', type: 'ReactNode', desc: '有效狀態（valid）下顯示的回饋文字。' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: '每週起始日，0 為週日、1 為週一，依此類推。' },
      { name: 'footer', type: 'boolean', default: 'false', desc: '顯示頁尾（今天／取消／確認按鈕）；開啟後選取日期不會自動關閉下拉。' },
      { name: 'hours', type: 'number[] | ((hour: number) => boolean)', desc: 'timepicker 可選的小時。' },
      { name: 'id', type: 'string', desc: '用於標籤與輸入框 id。' },
      { name: 'indicator', type: 'boolean | ReactNode', default: 'true', desc: '在輸入框右側顯示月曆圖示按鈕，點擊或按 Enter 可切換下拉。' },
      { name: 'inputDateFormat', type: '(date: Date) => string', desc: '自訂輸入框的日期顯示格式。' },
      { name: 'inputDateParse', type: '(value: string) => Date | null', desc: '自訂解析使用者在輸入框輸入的字串。' },
      { name: 'inputOnChangeDelay', type: 'number', default: '750', desc: '輸入框打字後延遲多少毫秒才解析輸入內容（debounce）。' },
      { name: 'inputReadOnly', type: 'boolean', default: 'false', desc: '輸入框唯讀，只能透過月曆選取。' },
      { name: 'invalid', type: 'boolean', desc: '標示為無效狀態並顯示 feedbackInvalid。' },
      { name: 'label', type: 'ReactNode', desc: '顯示在輸入框上方的標籤文字。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '月份、星期、輸入框日期顯示與解析使用的語系（BCP 47，例如 \'en-US\'、\'zh-TW\'）。' },
      { name: 'maxDate', type: 'Date | string', desc: '可選取的最大日期，超過者停用。' },
      { name: 'minDate', type: 'Date | string', desc: '可選取的最小日期，早於者停用。' },
      { name: 'minutes', type: 'boolean | number[] | ((minute: number) => boolean)', default: 'true', desc: 'timepicker 的分鐘設定。' },
      { name: 'monthFormat', type: "'long' | 'narrow' | 'short' | 'numeric' | '2-digit'", default: "'short'", desc: '月份檢視中月份儲存格的顯示格式。' },
      { name: 'name', type: 'string', desc: '輸入框的 name 屬性。' },
      { name: 'navigation', type: 'boolean', default: 'true', desc: '是否顯示月曆的上下月、上下年按鈕。' },
      { name: 'navYearFirst', type: 'boolean', default: 'false', desc: '月曆標題列的年份顯示在月份之前。' },
      { name: 'placeholder', type: 'string', default: "'Select date'", desc: '輸入框的 placeholder。' },
      { name: 'previewDateOnHover', type: 'boolean', default: 'true', desc: '滑鼠移到月曆日期上時，在輸入框預覽該日期。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '輸入框加上 required。' },
      { name: 'seconds', type: 'boolean | number[] | ((second: number) => boolean)', default: 'true', desc: 'timepicker 的秒數設定。' },
      { name: 'selectAdjacementDays', type: 'boolean', default: 'false', desc: '是否允許點選上個月／下個月的相鄰日期。' },
      { name: 'selectionType', type: "'day' | 'week' | 'month' | 'quarter' | 'year'", default: "'day'", desc: '選取單位。' },
      { name: 'showAdjacementDays', type: 'boolean', default: 'true', desc: '是否顯示上個月／下個月的相鄰日期。' },
      { name: 'showWeekNumber', type: 'boolean', default: 'false', desc: '月曆左側顯示週次欄。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '輸入框尺寸。' },
      { name: 'timepicker', type: 'boolean', default: 'false', desc: '在月曆下方加入時間選擇器，並自動顯示頁尾。' },
      { name: 'todayButton', type: 'boolean | ReactNode', default: "'Today'", desc: '頁尾「今天」按鈕。' },
      { name: 'todayButtonColor', type: 'string', default: "'primary'", desc: '「今天」按鈕顏色。' },
      { name: 'todayButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '「今天」按鈕尺寸。' },
      { name: 'todayButtonVariant', type: "'ghost' | 'outline'", desc: '「今天」按鈕樣式變體。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋文字改以 tooltip 樣式顯示。' },
      { name: 'valid', type: 'boolean', desc: '標示為有效狀態並顯示 feedbackValid。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '下拉面板初始是否展開。' },
      { name: 'weekdayFormat', type: "'long' | 'narrow' | 'short' | number | ((date: Date) => string)", default: '2', desc: '星期標題的格式。' },
      { name: 'weekNumbersLabel', type: 'string', desc: '週次欄標題文字。' },
      { name: 'yearFormat', type: "'numeric' | '2-digit'", default: "'numeric'", desc: '年份顯示格式。' }
    ],
    events: [
      { name: 'onDateChange', args: '(date: Date | string | null, formattedDate?: string)', desc: '日期改變時觸發。' },
      { name: 'onShow', desc: '下拉面板開啟時觸發。' },
      { name: 'onHide', desc: '下拉面板關閉時觸發。' }
    ]
  }
]

export function DatePickerPage() {
  const [vDate, setVDate] = useState(new Date(2022, 2, 1))
  const containerRef = useRef(null)

  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  }

  return (
    <>
      <h2 id="example">Example</h2>
      <h3 id="days">Days</h3>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <div className={c[1]}>
          {[undefined, c[6]].map((d, i) => (
            <div key={i} className={c[2][i]}>
              <CDatePicker date={d} label={c[5]} locale={c[3]} />
            </div>
          ))}
        </div>
      </TestDocCard>

      <h4 id="vmodel">vModel</h4>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div className="row mb-3">
          <div className={c[7]}>
            <CDatePicker date={vDate} onDateChange={setVDate} label={c[5]} locale={c[3]} />
          </div>
        </div>
        <div>{vDate && (vDate instanceof Date ? vDate.toLocaleDateString([], options) : String(vDate))}</div>
      </TestDocCard>

      {withPickers.map((item) => (
        <React.Fragment key={item.id}>
          <h4 id={item.id}>{item.title}</h4>
          <TestDocCard code={ex[item.ex][0]} jsxCode={ex[item.ex][0]} pugCode={ex[item.ex][1]}>
            <div className={c[1]}>
              {[undefined, item.date].map((d, i) => (
                <div key={i} className={c[2][i]}>
                  <CDatePicker date={d} footer={item.footer} locale={c[3]} timepicker={item.timepicker} />
                </div>
              ))}
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      {unitPickers.map((item) => (
        <React.Fragment key={item.id}>
          <h3 id={item.id}>{item.title}</h3>
          <TestDocCard code={ex[item.ex][0]} jsxCode={ex[item.ex][0]} pugCode={ex[item.ex][1]}>
            <div className={c[1]}>
              {[undefined, item.date].map((d, i) => (
                <div key={i} className={c[2][i]}>
                  <CDatePicker
                    date={d}
                    label={item.label}
                    locale={c[3]}
                    selectionType={item.type}
                    showWeekNumber={item.week}
                  />
                </div>
              ))}
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        {sizes.map((item) => (
          <div key={item.size} className={item.row}>
            <div className={item.col}>
              <CDatePicker locale={c[3]} size={item.size} />
            </div>
          </div>
        ))}
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <div className={c[1]}>
          <div className={c[4]}>
            <CDatePicker disabled locale={c[3]} />
          </div>
        </div>
      </TestDocCard>

      <h2 id="readonly">Readonly</h2>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <div className={c[1]}>
          <div className={c[4]}>
            <CDatePicker inputReadOnly locale={c[3]} />
          </div>
        </div>
      </TestDocCard>

      <h2 id="preview-date-on-hover">Preview date on hover</h2>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <div className={c[1]}>
          {previews.map((item, i) => (
            <div key={i} className={item.col}>
              <CDatePicker label={item.label} locale={c[3]} previewDateOnHover={item.preview} />
            </div>
          ))}
        </div>
      </TestDocCard>

      <h2 id="disabled-dates">Disabled dates</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <div className={c[1]}>
          <div className={c[4]}>
            <CDatePicker
              calendarDate={calendarDate}
              disabledDates={disabledDates}
              locale={c[3]}
              maxDate={maxDate}
              minDate={minDate}
            />
          </div>
        </div>
      </TestDocCard>

      <h3 id="disabling-weekends">Disabling weekends</h3>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        <div className={c[1]}>
          <div className={c[8]}>
            <CDatePicker disabledDates={disableWeekends} locale={c[3]} />
          </div>
        </div>
      </TestDocCard>

      <h2 id="non-english-locale">Non-english locale</h2>
      {localePickers.map((item) => (
        <React.Fragment key={item.id}>
          <h3 id={item.id}>{item.title}</h3>
          <TestDocCard code={ex[item.ex][0]} jsxCode={ex[item.ex][0]} pugCode={ex[item.ex][1]}>
            <div className={c[1]}>
              <div className={c[4]}>
                <CDatePicker placeholder={item.placeholder} locale={item.locale} />
              </div>
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <h2 id="right-to-left-support">Right to left support</h2>
      {rtlPickers.map((item) => (
        <React.Fragment key={item.id}>
          <h3 id={item.id}>{item.title}</h3>
          <TestDocCard code={ex[item.ex][0]} jsxCode={ex[item.ex][0]} pugCode={ex[item.ex][1]}>
            <div className={c[1]} dir="rtl">
              <div className={c[4]}>
                <CDatePicker placeholder={item.placeholder} locale={item.locale} />
              </div>
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <h2 id="custom-container">Custom container</h2>
      <TestDocCard code={ex[20][0]} jsxCode={ex[20][0]} pugCode={ex[20][1]}>
        <div ref={containerRef}>
          <CDatePicker container={containerRef.current} locale={c[3]} />
        </div>
      </TestDocCard>

      <h2 id="custom-formats">Custom formats</h2>
      {customFormats.map((item) => (
        <React.Fragment key={item.ex}>
          {item.id && <h3 id={item.id}>{item.title}</h3>}
          <TestDocCard code={ex[item.ex][0]} jsxCode={ex[item.ex][0]} pugCode={ex[item.ex][1]}>
            <div className={c[1]}>
              {item.cols.map((col, i) => (
                <div key={i} className={item.colClass}>
                  <CDatePicker
                    date={item.date}
                    label={col.label}
                    locale={col.locale}
                    placeholder={col.placeholder}
                    timepicker={item.timepicker}
                    inputDateParse={col.parse}
                    inputDateFormat={col.format}
                    selectionType={item.type}
                    showWeekNumber={item.week}
                  />
                </div>
              ))}
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}

export default DatePickerPage
