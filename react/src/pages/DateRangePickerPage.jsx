/**
 * 日期範圍選擇器組件文檔與實體驗證頁面 (DateRangePickerPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CDateRangePicker } from '@/coreui/components/CDateRangePicker.jsx'

const c = [
  'CDateRangePicker',
  'Date range',
  'en-US',
  'Rango de fechas',
  'es-ES',
  ['Fecha de inicio', 'Fecha de fin'],
  '2022/08/03',
  '2022/08/17',
  '2022/08/03 02:34:17 AM',
  '2022/09/17 11:29:41 PM',
  'col-sm-6 mb-3 mb-sm-0',
  'col-sm-6',
  'col-lg-5',
  'col-lg-6',
  'With preview (default)',
  'Without preview',
  "['Fecha de inicio', 'Fecha de fin']",
  (extra = '') =>
    `import React from 'react'\nimport { ${c[0]} } from '@coreui/react'${extra ? `\n${extra}` : ''}`,
  (body, script) => `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return (\n${body}\n  )\n}`,
  (body, script) => `${script}\n\nexport const Example = () => {\n  return pug\`\n${body}\n  \`\n}`,
  (attrs = '', scIdx = 0, rtl = false) => [
    `  <div className="row"${rtl ? ' dir="rtl"' : ''}>\n    <div className="${c[12]}">\n      <${c[0]}${attrs ? (attrs.startsWith('\n') ? `${attrs}/>` : ` ${attrs} />`) : ' />'}\n    </div>\n  </div>`,
    `  div.row${rtl ? '(dir="rtl")' : ''}\n    div.${c[12]}\n      ${c[0]}${attrs ? `(${attrs})` : ''}`,
    scIdx
  ],
  (col1, col2, a1, a2, scIdx = 0) => {
    const toHtml = (a) => `<${c[0]}${a.startsWith('\n') ? `${a}/>` : ` ${a} />`}`
    const toPug = (a) => `${c[0]}(${a.trim()})`
    return [
      `  <div className="row">\n    <div className="${col1}">\n      ${toHtml(a1)}\n    </div>\n    <div className="${col2}">\n      ${toHtml(a2)}\n    </div>\n  </div>`,
      `  div.row\n    div.${col1.replaceAll(' ', '.')}\n      ${toPug(a1)}\n    div.${col2.replaceAll(' ', '.')}\n      ${toPug(a2)}`,
      scIdx
    ]
  },
  (start, end, fmt, type) =>
    c[23](
      c[13],
      c[13],
      `\n        startDate="${start}"\n        endDate="${end}"\n        label="${c[1]}"\n        locale="${c[2]}"\n        inputDateParse={(date) => parse(date, '${fmt}', new Date())}\n        inputDateFormat={(date) => format(new Date(date), '${fmt}')}\n        selectionType="${type}"\n      `,
      `\n        startDate="${start}"\n        endDate="${end}"\n        label="${c[3]}"\n        locale="${c[4]}"\n        inputDateParse={(date) => parse(date, '${fmt}', new Date(), { locale: es })}\n        inputDateFormat={(date) => format(new Date(date), '${fmt}', { locale: es })}\n        selectionType="${type}"\n      `,
      5
    )
]

const selectionItems = [
  { id: 'weeks', title: 'Weeks', idx: 4, type: 'week', start: '2025W07', end: '2025W12', weekNum: true },
  { id: 'months', title: 'Months', idx: 5, type: 'month', start: '2022-08', end: '2023-05' },
  { id: 'quarters', title: 'Quarters', idx: 6, type: 'quarter', start: '2025Q3', end: '2026Q2' },
  { id: 'years', title: 'Years', idx: 7, type: 'year', start: '2022', end: '2028' }
]

const sizingItems = [
  { rowCls: ' mb-4', colCls: c[13], size: 'lg' },
  { rowCls: '', colCls: c[12], size: 'sm' }
]

const stateItems = [
  { id: 'disabled', title: 'Disabled', idx: 9, disabled: true, attr: `disabled locale="${c[2]}"` },
  { id: 'readonly', title: 'Readonly', idx: 10, readOnly: true, attr: `inputReadOnly locale="${c[2]}"` }
]

const localeGroups = [
  {
    id: 'non-english-locale',
    title: 'Non-english locale',
    items: [
      { id: 'auto', title: 'Auto', idx: 15, attr: '' },
      {
        id: 'chinese',
        title: 'Chinese',
        idx: 16,
        locale: 'zh-CN',
        placeholder: ['入住日期', '退房日期'],
        attr: `locale="zh-CN" placeholder={['入住日期', '退房日期']}`
      },
      {
        id: 'japanese',
        title: 'Japanese',
        idx: 17,
        locale: 'ja',
        placeholder: ['日付を選択', '終了日'],
        attr: `locale="ja" placeholder={['日付を選択', '終了日']}`
      },
      {
        id: 'korean',
        title: 'Korean',
        idx: 18,
        locale: 'ko',
        placeholder: ['날짜 선택', '종료일'],
        attr: `locale="ko" placeholder={['날짜 선택', '종료일']}`
      }
    ]
  },
  {
    id: 'right-to-left-support',
    title: 'Right to left support',
    dir: 'rtl',
    items: [
      {
        id: 'hebrew',
        title: 'Hebrew',
        idx: 19,
        locale: 'he-IL',
        placeholder: ['בחר תאריך', 'תאריך סיום'],
        attr: `placeholder={['בחר תאריך', 'תאריך סיום']} locale="he-IL"`
      },
      {
        id: 'persian',
        title: 'Persian',
        idx: 20,
        locale: 'fa-IR',
        placeholder: ['تاریخ شروع', 'تاریخ پایان'],
        attr: `locale="fa-IR" placeholder={['تاریخ شروع', 'تاریخ پایان']}`
      }
    ]
  }
]

const customFormatItems = [
  {
    idx: 21,
    col1: c[10],
    col2: c[11],
    start: c[6],
    end: c[7],
    placeholder: c[5],
    parseEn: (date) => parse(date, 'MMMM dd, yyyy', new Date()),
    formatEn: (date) => format(new Date(date), 'MMMM dd, yyyy'),
    parseEs: (date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es }),
    formatEs: (date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })
  },
  {
    id: 'custom-formats-with-timepicker',
    title: 'With timepicker',
    idx: 22,
    col1: 'col-lg-8 mb-3',
    col2: 'col-lg-8',
    start: c[8],
    end: c[9],
    placeholder: c[5],
    timepicker: true,
    parseEn: (date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date()),
    formatEn: (date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a'),
    parseEs: (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es }),
    formatEs: (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })
  },
  {
    id: 'custom-formats-weeks',
    title: 'Weeks',
    idx: 23,
    col1: c[13],
    col2: c[13],
    start: '2022W10',
    end: '2022W13',
    type: 'week',
    weekNum: true,
    parseEn: (date) =>
      parse(date, 'Io RRRR', new Date(), {
        useAdditionalWeekYearTokens: true
      }),
    formatEn: (date) => format(new Date(date), 'Io RRRR'),
    parseEs: (date) =>
      parse(date, 'Io RRRR', new Date(), {
        locale: es,
        useAdditionalWeekYearTokens: true
      }),
    formatEs: (date) => format(new Date(date), 'Io RRRR', { locale: es })
  },
  {
    id: 'custom-formats-months',
    title: 'Months',
    idx: 24,
    col1: c[13],
    col2: c[13],
    start: '2022-08',
    end: '2023-04',
    type: 'month',
    parseEn: (date) => parse(date, 'MMM yyyy', new Date()),
    formatEn: (date) => format(new Date(date), 'MMM yyyy'),
    parseEs: (date) => parse(date, 'MMM yyyy', new Date(), { locale: es }),
    formatEs: (date) => format(new Date(date), 'MMM yyyy', { locale: es })
  },
  {
    id: 'custom-formats-years',
    title: 'Years',
    idx: 25,
    col1: c[13],
    col2: c[13],
    start: '2022',
    end: '2024',
    type: 'year',
    parseEn: (date) => parse(date, 'yy', new Date()),
    formatEn: (date) => format(new Date(date), 'yy'),
    parseEs: (date) => parse(date, 'yy', new Date(), { locale: es }),
    formatEs: (date) => format(new Date(date), 'yy', { locale: es })
  }
]

// example 12
const calendarDate = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)]
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)

// example 13
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}

// example 14
const customRanges = {
  Today: [new Date(), new Date()],
  Yesterday: [
    new Date(new Date().setDate(new Date().getDate() - 1)),
    new Date(new Date().setDate(new Date().getDate() - 1))
  ],
  'Last 7 Days': [
    new Date(new Date().setDate(new Date().getDate() - 6)),
    new Date(new Date())
  ],
  'Last 30 Days': [
    new Date(new Date().setDate(new Date().getDate() - 29)),
    new Date(new Date())
  ],
  'This Month': [
    new Date(new Date().setDate(1)),
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)
  ],
  'Last Month': [
    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
    new Date(new Date().getFullYear(), new Date().getMonth(), 0)
  ]
}

const sc = [
  c[17](),
  `import React, { useState } from 'react'\nimport { ${c[0]} } from '@coreui/react'`,
  c[17](
    `\nconst calendarDate = new Date(2022, 2, 1)\nconst disabledDates = [\n  [new Date(2022, 2, 4), new Date(2022, 2, 7)],\n  new Date(2022, 2, 16),\n  new Date(2022, 3, 16),\n  [new Date(2022, 4, 2), new Date(2022, 4, 8)],\n]\nconst maxDate = new Date(2022, 5, 0)\nconst minDate = new Date(2022, 1, 1)`
  ),
  c[17](
    `\nconst disableWeekends = (date) => {\n  const day = date.getDay()\n  return day === 0 || day === 6\n}`
  ),
  c[17](
    `\nconst customRanges = {\n  Today: [new Date(), new Date()],\n  Yesterday: [\n    new Date(new Date().setDate(new Date().getDate() - 1)),\n    new Date(new Date().setDate(new Date().getDate() - 1)),\n  ],\n  'Last 7 Days': [\n    new Date(new Date().setDate(new Date().getDate() - 6)),\n    new Date(new Date()),\n  ],\n  'Last 30 Days': [\n    new Date(new Date().setDate(new Date().getDate() - 29)),\n    new Date(new Date()),\n  ],\n  'This Month': [\n    new Date(new Date().setDate(1)),\n    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),\n  ],\n  'Last Month': [\n    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),\n    new Date(new Date().getFullYear(), new Date().getMonth(), 0),\n  ],\n}`
  ),
  `import React from 'react'\nimport { ${c[0]} } from '@coreui/react'\nimport { format, parse } from 'date-fns'\nimport { es } from 'date-fns/locale'`
]

const s = [
  `\n  <div className="row mb-4">\n    <div className="${c[13]}">\n      <${c[0]} locale="${c[2]}" size="lg" />\n    </div>\n  </div>\n  <div className="row">\n    <div className="${c[12]}">\n      <${c[0]} locale="${c[2]}" size="sm" />\n    </div>\n  </div>`,
  `  div.row.mb-4\n    div.${c[13]}\n      ${c[0]}(locale="${c[2]}" size="lg")\n  div.row\n    div.${c[12]}\n      ${c[0]}(locale="${c[2]}" size="sm")`
]

const ex = [
  c[23](
    c[10],
    c[11],
    `label="${c[1]}" locale="${c[2]}"`,
    `startDate="${c[6]}" endDate="${c[7]}" label="${c[1]}" locale="${c[2]}"`
  ),
  [
    `  <div className="row mb-3">\n    <div className="${c[13]}">\n      <${c[0]}\n        startDate={vStartDate}\n        endDate={vEndDate}\n        onStartDateChange={setVStartDate}\n        onEndDateChange={setVEndDate}\n        label="${c[1]}"\n        locale="${c[2]}"\n      />\n    </div>\n  </div>\n  <div>\n    {vStartDate && vStartDate.toLocaleDateString([], options)} -\n    {vEndDate && vEndDate.toLocaleDateString([], options)}\n  </div>`,
    `  div.row.mb-3\n    div.${c[13]}\n      ${c[0]}(\n        startDate=vStartDate\n        endDate=vEndDate\n        onStartDateChange=setVStartDate\n        onEndDateChange=setVEndDate\n        label="${c[1]}"\n        locale="${c[2]}"\n      )\n  div {vStartDate && vStartDate.toLocaleDateString([], options)} - {vEndDate && vEndDate.toLocaleDateString([], options)}`,
    1
  ],
  c[23](
    'col-lg-7 mb-3',
    'col-lg-7',
    `locale="${c[2]}" timepicker`,
    `\n        startDate="${c[8]}"\n        endDate="${c[9]}"\n        locale="${c[2]}"\n        timepicker\n      `
  ),
  c[23](
    c[10],
    c[11],
    `footer locale="${c[2]}"`,
    `startDate="${c[6]}" endDate="${c[7]}" footer locale="${c[2]}"`
  ),
  ...selectionItems.map(({ type, start, end, weekNum }) =>
    c[23](
      c[10],
      c[11],
      `label="${c[1]}" locale="${c[2]}" selectionType="${type}"${weekNum ? ' showWeekNumber' : ''}`,
      weekNum
        ? `\n        startDate="${start}"\n        endDate="${end}"\n        label="${c[1]}"\n        locale="${c[2]}"\n        selectionType="${type}"\n        showWeekNumber\n      `
        : `\n        label="${c[1]}"\n        locale="${c[2]}"\n        selectionType="${type}"\n        startDate="${start}"\n        endDate="${end}"\n      `
    )
  ),
  [s[0].slice(1), s[1].slice(1), 0],
  ...stateItems.map(({ attr }) => c[22](attr)),
  c[23](
    c[10],
    c[11],
    `label="${c[14]}" locale="${c[2]}"`,
    `label="${c[15]}" locale="${c[2]}" previewDateOnHover={false}`
  ),
  c[22](
    `\n        calendarDate={calendarDate}\n        disabledDates={disabledDates}\n        locale="${c[2]}"\n        maxDate={maxDate}\n        minDate={minDate}\n      `,
    2
  ),
  c[22](`disabledDates={disableWeekends} locale="${c[2]}"`, 3),
  c[22]('ranges={customRanges}', 4),
  ...localeGroups.flatMap((g) => g.items.map((item) => c[22](item.attr, 0, Boolean(g.dir)))),
  c[23](
    c[10],
    c[11],
    `\n        startDate="${c[6]}"\n        endDate="${c[7]}"\n        label="${c[1]}"\n        locale="${c[2]}"\n        inputDateParse={(date) => parse(date, 'MMMM dd, yyyy', new Date())}\n        inputDateFormat={(date) => format(new Date(date), 'MMMM dd, yyyy')}\n      `,
    `\n        startDate="${c[6]}"\n        endDate="${c[7]}"\n        label="${c[3]}"\n        locale="${c[4]}"\n        placeholder={${c[16]}}\n        inputDateParse={(date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es })}\n        inputDateFormat={(date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })}\n      `,
    5
  ),
  c[23](
    'col-lg-8 mb-3',
    'col-lg-8',
    `\n        startDate="${c[8]}"\n        endDate="${c[9]}"\n        label="${c[1]}"\n        locale="${c[2]}"\n        timepicker\n        inputDateParse={(date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date())}\n        inputDateFormat={(date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')}\n      `,
    `\n        startDate="${c[8]}"\n        endDate="${c[9]}"\n        label="${c[3]}"\n        locale="${c[4]}"\n        placeholder={${c[16]}}\n        timepicker\n        inputDateParse={(date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es })}\n        inputDateFormat={(date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })}\n      `,
    5
  ),
  c[23](
    c[13],
    c[13],
    `\n        startDate="2022W10"\n        endDate="2022W13"\n        label="${c[1]}"\n        locale="${c[2]}"\n        inputDateParse={(date) =>\n          parse(date, 'Io RRRR', new Date(), {\n            useAdditionalWeekYearTokens: true,\n          })}\n        inputDateFormat={(date) => format(new Date(date), 'Io RRRR')}\n        selectionType="week"\n        showWeekNumber\n      `,
    `\n        startDate="2022W10"\n        endDate="2022W13"\n        label="${c[3]}"\n        locale="${c[4]}"\n        inputDateParse={(date) =>\n          parse(date, 'Io RRRR', new Date(), {\n            locale: es,\n            useAdditionalWeekYearTokens: true,\n          })}\n        inputDateFormat={(date) => format(new Date(date), 'Io RRRR', { locale: es })}\n        selectionType="week"\n        showWeekNumber\n      `,
    5
  ),
  c[24]('2022-08', '2023-04', 'MMM yyyy', 'month'),
  c[24]('2022', '2024', 'yy', 'year')
].map(([h, p, i]) => [
  i === 1 ? c[20](h, sc[i]) : c[18](h, sc[i]),
  i === 1 ? c[21](p, sc[i]) : c[19](p, sc[i])
])

// ---- API ----
const apiItems = [
  {
    name: c[0],
    note: '根元素為 CFormControlWrapper，未宣告為 props 的屬性（含 class、style）不會落在任何元素上。輸入框的 id、name 由 props 的 id、name 決定。',
    props: [
      { name: 'ariaNavNextMonthLabel', type: 'string', default: "'Next month'", desc: '日曆「下個月」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavNextYearLabel', type: 'string', default: "'Next year'", desc: '日曆「下一年」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavPrevMonthLabel', type: 'string', default: "'Previous month'", desc: '日曆「上個月」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavPrevYearLabel', type: 'string', default: "'Previous year'", desc: '日曆「上一年」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'calendars', type: 'number', default: '2', desc: '並排顯示的日曆數量；視窗寬度小於 768px 時固定只顯示 1 個。' },
      { name: 'calendarDate', type: 'Date | string', desc: '日曆初始顯示的日期（月份）。' },
      { name: 'cancelButton', type: 'boolean | ReactNode', default: "'Cancel'", desc: '頁尾取消按鈕的文字；傳 false 不顯示。' },
      { name: 'cancelButtonColor', type: 'string', default: "'primary'", desc: '取消按鈕的顏色。' },
      { name: 'cancelButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '取消按鈕尺寸。' },
      { name: 'cancelButtonVariant', type: "'ghost' | 'outline'", default: "'ghost'", desc: '取消按鈕的樣式變體。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '有選取日期時，是否顯示清除按鈕。' },
      { name: 'closeOnSelect', type: 'boolean', default: 'true', desc: '完成選取後是否自動關閉下拉面板。' },
      { name: 'confirmButton', type: 'boolean | ReactNode', default: "'OK'", desc: '頁尾確認按鈕的文字；傳 false 不顯示。' },
      { name: 'confirmButtonColor', type: 'string', default: "'primary'", desc: '確認按鈕的顏色。' },
      { name: 'confirmButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '確認按鈕尺寸。' },
      { name: 'confirmButtonVariant', type: "'ghost' | 'outline'", desc: '確認按鈕的樣式變體。' },
      { name: 'container', type: "'dropdown' | 'inline' | string | HTMLElement | (() => HTMLElement)", default: "'dropdown'", desc: '面板顯示方式。' },
      { name: 'dayFormat', type: "'numeric' | '2-digit' | ((date: Date) => string | number)", default: "'numeric'", desc: '日期格子的顯示格式。' },
      { name: 'monthFormat', type: "'long' | 'narrow' | 'short' | 'numeric' | '2-digit'", default: "'short'", desc: '日曆標題與月份檢視的月份顯示格式。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用元件。' },
      { name: 'disabledDates', type: 'Date | Array<Date | [Date, Date] | ((date: Date) => boolean)> | ((date: Date) => boolean)', desc: '停用的日期。' },
      { name: 'endDate', type: 'Date | string', desc: '結束日期。' },
      { name: 'feedback', type: 'ReactNode', desc: '一般回饋訊息文字。' },
      { name: 'feedbackInvalid', type: 'ReactNode', desc: '驗證失敗時顯示的回饋文字。' },
      { name: 'feedbackValid', type: 'ReactNode', desc: '驗證通過時顯示的回饋文字。' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: '每週起始日，0 為週日、1 為週一。' },
      { name: 'footer', type: 'boolean', default: 'false', desc: '是否顯示頁尾。' },
      { name: 'hours', type: 'number[] | ((hour: number) => boolean)', desc: '時間選擇器可選的小時。' },
      { name: 'id', type: 'string | string[]', desc: '輸入框 id。' },
      { name: 'indicator', type: 'boolean | ReactNode', default: 'true', desc: '是否顯示輸入框右側的開關圖示。' },
      { name: 'inputDateFormat', type: '(date: Date) => string', desc: '自訂輸入框內日期的顯示格式。' },
      { name: 'inputDateParse', type: '(value: string) => Date | string | null', desc: '自訂輸入框文字轉日期的解析函式。' },
      { name: 'inputOnChangeDelay', type: 'number', default: '750', desc: '在輸入框打字後，延遲多少毫秒才解析並更新日期（debounce）。' },
      { name: 'inputReadOnly', type: 'boolean', default: 'false', desc: '輸入框設為唯讀。' },
      { name: 'invalid', type: 'boolean', desc: '強制顯示為驗證失敗狀態。' },
      { name: 'label', type: 'ReactNode', desc: '輸入框上方的標籤文字。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '日期與時間顯示、輸入解析所用的語系。' },
      { name: 'maxDate', type: 'Date | string', desc: '最大可選日期。' },
      { name: 'minDate', type: 'Date | string', desc: '最小可選日期。' },
      { name: 'minutes', type: 'number[] | boolean | ((minute: number) => boolean)', default: 'true', desc: '時間選擇器的分鐘設定。' },
      { name: 'name', type: 'string | string[]', desc: '輸入框 name。' },
      { name: 'navigation', type: 'boolean', default: 'true', desc: '是否顯示日曆的上一月／下一月導覽。' },
      { name: 'navYearFirst', type: 'boolean', default: 'false', desc: '日曆標題是否把年份放在月份前面。' },
      { name: 'placeholder', type: 'string | [string, string]', default: "['Start date', 'End date']", desc: '輸入框佔位文字。' },
      { name: 'previewDateOnHover', type: 'boolean', default: 'true', desc: '滑鼠移過日曆日期時，是否在對應輸入框預覽該日期。' },
      { name: 'range', type: 'boolean', default: 'true', desc: '是否為區間選取。' },
      { name: 'ranges', type: 'Record<string, [Date | string, Date | string]>', desc: '預設區間快捷按鈕。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '輸入框加上 required 屬性。' },
      { name: 'seconds', type: 'number[] | boolean | ((second: number) => boolean)', default: 'true', desc: '時間選擇器的秒數。' },
      { name: 'selectionType', type: "'day' | 'week' | 'month' | 'quarter' | 'year'", default: "'day'", desc: '選取單位。' },
      { name: 'separator', type: 'boolean | ReactNode', default: 'true', desc: '區間模式下，兩個輸入框之間是否顯示分隔線。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '元件尺寸。' },
      { name: 'startDate', type: 'Date | string', desc: '開始日期。' },
      { name: 'timepicker', type: 'boolean', default: 'false', desc: '是否在日曆下方加入時間選擇器。' },
      { name: 'todayButton', type: 'boolean | ReactNode', default: "'Today'", desc: '頁尾「今天」按鈕。' },
      { name: 'valid', type: 'boolean', desc: '強制顯示為驗證通過狀態。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '下拉面板的初始顯示狀態。' },
      { name: 'weekdayFormat', type: "number | 'long' | 'narrow' | 'short' | ((date: Date) => string)", default: '2', desc: '星期標題格式。' },
      { name: 'weekNumbersLabel', type: 'string', desc: '週數欄標題文字。' },
      { name: 'yearFormat', type: "'numeric' | '2-digit'", default: "'numeric'", desc: '年份顯示格式。' }
    ],
    events: [
      { name: 'onStartDateChange', args: '(date: Date | string | null, formatted?: string)', desc: '開始日期改變時觸發。' },
      { name: 'onEndDateChange', args: '(date: Date | string | null, formatted?: string)', desc: '結束日期改變時觸發。' },
      { name: 'onShow', desc: '下拉面板開啟時觸發。' },
      { name: 'onHide', desc: '下拉面板關閉時觸發。' }
    ]
  }
]

export function DateRangePickerPage() {
  const [vStartDate, setVStartDate] = useState(new Date(2022, 2, 1))
  const [vEndDate, setVEndDate] = useState(new Date(2022, 2, 7))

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
        <div className="row">
          <div className={c[10]}>
            <CDateRangePicker label={c[1]} locale={c[2]} />
          </div>
          <div className={c[11]}>
            <CDateRangePicker startDate={c[6]} endDate={c[7]} label={c[1]} locale={c[2]} />
          </div>
        </div>
      </TestDocCard>

      <h4 id="vmodel">vModel</h4>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <div className="row mb-3">
          <div className={c[13]}>
            <CDateRangePicker
              startDate={vStartDate}
              endDate={vEndDate}
              onStartDateChange={setVStartDate}
              onEndDateChange={setVEndDate}
              label={c[1]}
              locale={c[2]}
            />
          </div>
        </div>
        <div>
          {vStartDate && (vStartDate instanceof Date ? vStartDate.toLocaleDateString([], options) : String(vStartDate))} -{' '}
          {vEndDate && (vEndDate instanceof Date ? vEndDate.toLocaleDateString([], options) : String(vEndDate))}
        </div>
      </TestDocCard>

      <h4 id="with-timepicker">With timepicker</h4>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <div className="row">
          <div className="col-lg-7 mb-3">
            <CDateRangePicker locale={c[2]} timepicker />
          </div>
          <div className="col-lg-7">
            <CDateRangePicker startDate={c[8]} endDate={c[9]} locale={c[2]} timepicker />
          </div>
        </div>
      </TestDocCard>

      <h4 id="with-footer">With footer</h4>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <div className="row">
          <div className={c[10]}>
            <CDateRangePicker footer locale={c[2]} />
          </div>
          <div className={c[11]}>
            <CDateRangePicker startDate={c[6]} endDate={c[7]} footer locale={c[2]} />
          </div>
        </div>
      </TestDocCard>

      {selectionItems.map((item) => (
        <React.Fragment key={item.id}>
          <h3 id={item.id}>{item.title}</h3>
          <TestDocCard code={ex[item.idx][0]} jsxCode={ex[item.idx][0]} pugCode={ex[item.idx][1]}>
            <div className="row">
              <div className={c[10]}>
                <CDateRangePicker
                  label={c[1]}
                  locale={c[2]}
                  selectionType={item.type}
                  showWeekNumber={item.weekNum}
                />
              </div>
              <div className={c[11]}>
                <CDateRangePicker
                  startDate={item.start}
                  endDate={item.end}
                  label={c[1]}
                  locale={c[2]}
                  selectionType={item.type}
                  showWeekNumber={item.weekNum}
                />
              </div>
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        {sizingItems.map((item) => (
          <div key={item.size} className={`row${item.rowCls}`}>
            <div className={item.colCls}>
              <CDateRangePicker locale={c[2]} size={item.size} />
            </div>
          </div>
        ))}
      </TestDocCard>

      {stateItems.map((item) => (
        <React.Fragment key={item.id}>
          <h2 id={item.id}>{item.title}</h2>
          <TestDocCard code={ex[item.idx][0]} jsxCode={ex[item.idx][0]} pugCode={ex[item.idx][1]}>
            <div className="row">
              <div className={c[12]}>
                <CDateRangePicker
                  disabled={item.disabled}
                  inputReadOnly={item.readOnly}
                  locale={c[2]}
                />
              </div>
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <h2 id="preview-date-on-hover">Preview date on hover</h2>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <div className="row">
          <div className={c[10]}>
            <CDateRangePicker label={c[14]} locale={c[2]} />
          </div>
          <div className={c[11]}>
            <CDateRangePicker label={c[15]} locale={c[2]} previewDateOnHover={false} />
          </div>
        </div>
      </TestDocCard>

      <h2 id="disabled-dates">Disabled dates</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <div className="row">
          <div className={c[12]}>
            <CDateRangePicker
              calendarDate={calendarDate}
              disabledDates={disabledDates}
              locale={c[2]}
              maxDate={maxDate}
              minDate={minDate}
            />
          </div>
        </div>
      </TestDocCard>

      <h3 id="disabling-weekends">Disabling weekends</h3>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        <div className="row">
          <div className={c[12]}>
            <CDateRangePicker disabledDates={disableWeekends} locale={c[2]} />
          </div>
        </div>
      </TestDocCard>

      <h2 id="custom-ranges">Custom ranges</h2>
      <TestDocCard code={ex[14][0]} jsxCode={ex[14][0]} pugCode={ex[14][1]}>
        <div className="row">
          <div className={c[12]}>
            <CDateRangePicker ranges={customRanges} />
          </div>
        </div>
      </TestDocCard>

      {localeGroups.map((group) => (
        <React.Fragment key={group.id}>
          <h2 id={group.id}>{group.title}</h2>
          {group.items.map((item) => (
            <React.Fragment key={item.id}>
              <h3 id={item.id}>{item.title}</h3>
              <TestDocCard code={ex[item.idx][0]} jsxCode={ex[item.idx][0]} pugCode={ex[item.idx][1]}>
                <div className="row" dir={group.dir}>
                  <div className={c[12]}>
                    <CDateRangePicker locale={item.locale} placeholder={item.placeholder} />
                  </div>
                </div>
              </TestDocCard>
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}

      <h2 id="custom-formats">Custom formats</h2>
      {customFormatItems.map((item) => (
        <React.Fragment key={item.idx}>
          {item.id && <h3 id={item.id}>{item.title}</h3>}
          <TestDocCard code={ex[item.idx][0]} jsxCode={ex[item.idx][0]} pugCode={ex[item.idx][1]}>
            <div className="row">
              <div className={item.col1}>
                <CDateRangePicker
                  startDate={item.start}
                  endDate={item.end}
                  label={c[1]}
                  locale={c[2]}
                  timepicker={item.timepicker}
                  inputDateParse={item.parseEn}
                  inputDateFormat={item.formatEn}
                  selectionType={item.type}
                  showWeekNumber={item.weekNum}
                />
              </div>
              <div className={item.col2}>
                <CDateRangePicker
                  startDate={item.start}
                  endDate={item.end}
                  label={c[3]}
                  locale={c[4]}
                  placeholder={item.placeholder}
                  timepicker={item.timepicker}
                  inputDateParse={item.parseEs}
                  inputDateFormat={item.formatEs}
                  selectionType={item.type}
                  showWeekNumber={item.weekNum}
                />
              </div>
            </div>
          </TestDocCard>
        </React.Fragment>
      ))}

      <ApiTable items={apiItems} />
    </>
  )
}

export default DateRangePickerPage
