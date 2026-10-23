<template>
  <template v-for="(item, i) in demoItems" :key="i">
    <h2 v-if="item.h2" :id="item.h2[0]">{{ item.h2[1] }}</h2>
    <h3 v-if="item.h3" :id="item.h3[0]">{{ item.h3[1] }}</h3>
    <TestDocCard :code="ex[i][0]" :pug-code="ex[i][1]">
      <div :class="c[2]" :dir="item.dir">
        <CCalendar :class="c[3]" v-bind="item.props" />
      </div>
    </TestDocCard>
  </template>
  <h2 id="custom-cell-rendering">Custom cell rendering</h2>
  <h3 id="pricing-calendar-with-custom-cells">Pricing calendar with custom cells</h3>
  <TestDocCard :code="ex[16][0]" :pug-code="ex[16][1]">
    <div :class="c[2]">
      <CCalendar
        :calendar-date="calendarDate17"
        :calendars="2"
        :class="c[3]"
        :locale="c[4]"
        :max-date="new Date(2025, 11, 31)"
        :min-date="new Date(2022, 0, 1)"
        range
        @calendar-date-change="handleCalendarDateChange"
      >
        <template #dayCell="{ date, isInCurrentMonth, isSelected }">
          <div :class="c[8]">
            <div>{{ date.toLocaleDateString(c[4], { day: '2-digit' }) }}</div>
            <small
              :class="
                isSelected ? c[5] : !isInCurrentMonth ? `${c[6]} opacity-75` : c[6]
              "
              :style="c[7]"
            >
              {{ dayPrices[toISODate(date)] ? `$${dayPrices[toISODate(date)]}` : '-' }}
            </small>
          </div>
        </template>
        <template v-for="slot in cellSlots" :key="slot.name" #[slot.name]="{ date, isSelected }">
          <div :class="c[8]">
            <div>{{ slot.label(date) }}</div>
            <small :class="isSelected ? c[5] : c[6]" :style="c[7]">
              {{ slot.price(date) }}
            </small>
          </div>
        </template>
      </CCalendar>
    </div>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref, onMounted } from 'vue'
import CCalendar from '@/coreui/components/CCalendar.vue'

const c = [
  'template',
  'CCalendar',
  'd-flex justify-content-center',
  'border rounded',
  'en-US',
  'text-reset',
  'text-body-tertiary',
  'font-size: 0.75rem',
  'py-1',
  ':calendars="2"',
  'locale="en-US"',
  `const disableWeekends = (date) => {\n  const day = date.getDay()\n  return day === 0 || day === 6\n}`,
  (post = '', pre = '', dir = '') =>
    `  <div class="${c[2]}"${dir ? ` ${dir}` : ''}>\n    <${c[1]}${pre ? ` ${pre}` : ''} class="${c[3]}"${post ? ` ${post}` : ''} />\n  </div>`,
  (attrs = '', dir = '') =>
    `  div.d-flex.justify-content-center${dir ? `(${dir})` : ''}\n    ${c[1]}.border.rounded${attrs ? `(${attrs})` : ''}`,
  (pre, post) =>
    `  <div class="${c[2]}">\n    <${c[1]}\n${pre ? `${pre}\n` : ''}      class="${c[3]}"\n${post}\n    />\n  </div>`,
  (pre, post) =>
    `  div.d-flex.justify-content-center\n    ${c[1]}.border.rounded(\n${pre ? `${pre}\n` : ''}${post}\n    )`,
  (extra = '', pre = '') =>
    `<script setup>${pre ? `\n${pre}` : ''}\nimport { ${c[1]} } from '@coreui/vue-pro'${extra ? `\n\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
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
    props: { locale: c[4], startDate: '2024/02/13' }
  },
  {
    h3: ['weeks', 'Weeks'],
    props: { locale: c[4], selectionType: 'week', showWeekNumber: true, startDate: '2024W15' }
  },
  {
    h3: ['months', 'Months'],
    props: { locale: c[4], selectionType: 'month', startDate: '2024-2' }
  },
  {
    h3: ['quarters', 'Quarters'],
    props: { locale: c[4], selectionType: 'quarter', startDate: '2024Q1' }
  },
  {
    h3: ['years', 'Years'],
    props: { locale: c[4], selectionType: 'year', startDate: '2024' }
  },
  {
    h2: ['multiple-calendar-panels', 'Multiple calendar panels'],
    props: { calendars: 2, locale: c[4] }
  },
  {
    h2: ['range-selection', 'Range selection'],
    props: {
      calendars: 2,
      endDate: '2022/09/08',
      locale: c[4],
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
      locale: c[4],
      maxDate,
      minDate,
      range: true
    }
  },
  {
    h3: ['disabling-weekends', 'Disabling weekends'],
    props: { calendars: 2, disabledDates: disableWeekends, locale: c[4], range: true }
  },
  {
    h3: ['combining-functions-and-specific-dates', 'Combining functions and specific dates'],
    props: {
      calendarDate: new Date(2024, 10, 1),
      calendars: 2,
      disabledDates: [disableWeekends, ...specificDates],
      locale: c[4],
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

// example 17
const calendarDate17 = ref(new Date(2025, 0, 1))

const dayPrices = ref({})
const monthRanges = ref({})
const yearRanges = ref({})

const fetchedKeys = new Set()
const inFlightKeys = new Set()

const toISODate = (date) => date.toISOString().slice(0, 10)
const monthKey = (year, monthIndex) => `${year}-${String(monthIndex + 1).padStart(2, '0')}-01`
const yearKey = (year) => `${year}-01-01`

const cellSlots = [
  {
    name: 'monthCell',
    label: (date) => date.toLocaleDateString(c[4], { month: 'short' }),
    price: (date) => {
      const r = monthRanges.value[monthKey(date.getFullYear(), date.getMonth())]
      return r ? `$${r.min}-$${r.max}` : '-'
    },
    labelExpr: "date.toLocaleDateString('en-US', { month: 'short' })",
    rangeExpr: 'monthRanges[monthKey(date.getFullYear(), date.getMonth())]'
  },
  {
    name: 'yearCell',
    label: (date) => date.getFullYear(),
    price: (date) => {
      const r = yearRanges.value[yearKey(date.getFullYear())]
      return r ? `$${r.min}-$${r.max}` : '-'
    },
    labelExpr: 'date.getFullYear()',
    rangeExpr: 'yearRanges[yearKey(date.getFullYear())]'
  }
]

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

const fetchPricingData = async (startDate, endDate, view, limit = 400) => {
  const start = toISODate(startDate)
  const end = toISODate(endDate)
  const requestKey = `${view}:${start}:${end}:${limit}`

  if (fetchedKeys.has(requestKey) || inFlightKeys.has(requestKey)) {
    return
  }

  inFlightKeys.add(requestKey)

  try {
    const response = await fetch(
      `https://apitest.coreui.io/demos/daily-rates.php?start_date=${start}&end_date=${end}&view=${view}&limit=${limit}`
    )
    const data = await response.json()

    fetchedKeys.add(requestKey)

    if (view === 'days') {
      dayPrices.value = { ...dayPrices.value, ...data }
      return
    }

    if (view === 'months') {
      monthRanges.value = { ...monthRanges.value, ...data }
      return
    }

    yearRanges.value = { ...yearRanges.value, ...data }
  } catch (error) {
    console.error('Error fetching pricing data:', error)
  } finally {
    inFlightKeys.delete(requestKey)
  }
}

const requestFor = async (date, view) => {
  const { startDate, endDate } = getDateRangeForView(date, view)
  await fetchPricingData(startDate, endDate, view)
}

const handleCalendarDateChange = async (date, view = 'days') => {
  calendarDate17.value = date
  await requestFor(date, view)
}

onMounted(async () => {
  await requestFor(calendarDate17.value, 'days')
})

const sc = [
  c[16](),
  c[16](
    `const calendarDate = new Date(2022, 2, 1)\nconst disabledDates = [\n  [new Date(2022, 2, 4), new Date(2022, 2, 7)],\n  new Date(2022, 2, 16),\n  new Date(2022, 3, 16),\n  [new Date(2022, 4, 2), new Date(2022, 4, 8)],\n]\nconst maxDate = new Date(2022, 5, 0)\nconst minDate = new Date(2022, 1, 1)`
  ),
  c[16](c[11]),
  c[16](
    `${c[11]}\n\nconst specificDates = [new Date(2024, 10, 25), new Date(2024, 11, 4), new Date(2024, 11, 12)]`
  ),
  c[16](
    `const calendarDate = ref(new Date(2025, 0, 1))

const dayPrices = ref({})
const monthRanges = ref({})
const yearRanges = ref({})

const fetchedKeys = new Set()
const inFlightKeys = new Set()

const toISODate = (date) => date.toISOString().slice(0, 10)

const monthKey = (year, monthIndex) => \`\${year}-\${String(monthIndex + 1).padStart(2, '0')}-01\`

const yearKey = (year) => \`\${year}-01-01\`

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

const fetchPricingData = async (startDate, endDate, view, limit = 400) => {
  const start = toISODate(startDate)
  const end = toISODate(endDate)
  const requestKey = \`\${view}:\${start}:\${end}:\${limit}\`

  if (fetchedKeys.has(requestKey) || inFlightKeys.has(requestKey)) {
    return
  }

  inFlightKeys.add(requestKey)

  try {
    const response = await fetch(
      \`https://apitest.coreui.io/demos/daily-rates.php?start_date=\${start}&end_date=\${end}&view=\${view}&limit=\${limit}\`
    )
    const data = await response.json()

    fetchedKeys.add(requestKey)

    if (view === 'days') {
      dayPrices.value = { ...dayPrices.value, ...data }
      return
    }

    if (view === 'months') {
      monthRanges.value = { ...monthRanges.value, ...data }
      return
    }

    yearRanges.value = { ...yearRanges.value, ...data }
  } catch (error) {
    console.error('Error fetching pricing data:', error)
  } finally {
    inFlightKeys.delete(requestKey)
  }
}

const requestFor = async (date, view) => {
  const { startDate, endDate } = getDateRangeForView(date, view)
  await fetchPricingData(startDate, endDate, view)
}

const handleCalendarDateChange = async (date, view = 'days') => {
  calendarDate.value = date
  await requestFor(date, view)
}

onMounted(async () => {
  await requestFor(calendarDate.value, 'days')
})`,
    "import { ref } from 'vue'"
  )
]

const s = [
  '',
  '',
  `      ${c[10]}\n      selection-type="week"\n      show-week-number\n      start-date="2024W15"`,
  `      end-date="2022/09/08"\n      ${c[10]}\n      range\n      start-date="2022/08/23"`,
  `      :calendar-date="calendarDate"\n      ${c[9]}`,
  `      :disabled-dates="disabledDates"\n      ${c[10]}\n      :max-date="maxDate"\n      :min-date="minDate"\n      range`,
  `      :disabled-dates="disableWeekends"\n      ${c[10]}\n      range`,
  `      :calendar-date="new Date(2024, 10, 1)"\n      ${c[9]}`,
  `      :disabled-dates="[disableWeekends, ...specificDates]"\n      ${c[10]}\n      range`
]

for (const { name, labelExpr, rangeExpr } of cellSlots) {
  s[0] += `\n      <${c[0]} #${name}="{ date, isSelected }">
        <div class="${c[8]}">
          <div>{{ ${labelExpr} }}</div>
          <small
            :class="isSelected ? '${c[5]}' : '${c[6]}'"
            style="${c[7]}"
          >
            {{
              ${rangeExpr}
                ? \`$\${${rangeExpr}.min}-$\${${rangeExpr}.max}\`
                : '-'
            }}
          </small>
        </div>
      </${c[0]}>`
  s[1] += `\n      ${c[0]}(#${name}="{ date, isSelected }")
        div.${c[8]}
          div {{ ${labelExpr} }}
          small(:class="isSelected ? '${c[5]}' : '${c[6]}'" style="${c[7]}")
            | {{
            |   ${rangeExpr}
            |     ? \`$\${${rangeExpr}.min}-$\${${rangeExpr}.max}\`
            |     : '-'
            | }}`
}

const ex = [
  [c[12](`${c[10]} start-date="2024/02/13"`), c[13](`${c[10]} start-date="2024/02/13"`), 0],
  [c[14]('', s[2]), c[15]('', s[2]), 0],
  [
    c[12](`${c[10]} selection-type="month" start-date="2024-2"`),
    c[13](`${c[10]} selection-type="month" start-date="2024-2"`),
    0
  ],
  [
    c[12](`${c[10]} selection-type="quarter" start-date="2024Q1"`),
    c[13](`${c[10]} selection-type="quarter" start-date="2024Q1"`),
    0
  ],
  [
    c[12](`${c[10]} selection-type="year" start-date="2024"`),
    c[13](`${c[10]} selection-type="year" start-date="2024"`),
    0
  ],
  [c[12](c[10], c[9]), c[13](`${c[9]} ${c[10]}`), 0],
  [c[14](`      ${c[9]}`, s[3]), c[15](`      ${c[9]}`, s[3]), 0],
  [c[14](s[4], s[5]), c[15](s[4], s[5]), 1],
  [c[14](`      ${c[9]}`, s[6]), c[15](`      ${c[9]}`, s[6]), 2],
  [c[14](s[7], s[8]), c[15](s[7], s[8]), 3],
  [c[12](), c[13](), 0],
  [c[12]('locale="zh-CN"'), c[13]('locale="zh-CN"'), 0],
  [c[12]('locale="ja"'), c[13]('locale="ja"'), 0],
  [c[12]('locale="ko"'), c[13]('locale="ko"'), 0],
  [c[12]('locale="he-IL"', '', 'dir="rtl"'), c[13]('locale="he-IL"', 'dir="rtl"'), 0],
  [c[12]('locale="fa-IR"'), c[13]('locale="fa-IR"'), 0],
  [
    `  <div class="${c[2]}">
    <${c[1]}
      :calendar-date="calendarDate"
      ${c[9]}
      class="${c[3]}"
      ${c[10]}
      :max-date="new Date(2025, 11, 31)"
      :min-date="new Date(2022, 0, 1)"
      range
      @calendar-date-change="handleCalendarDateChange"
    >
      <${c[0]} #dayCell="{ date, isInCurrentMonth, isSelected }">
        <div class="${c[8]}">
          <div>{{ date.toLocaleDateString('${c[4]}', { day: '2-digit' }) }}</div>
          <small
            :class="
              isSelected
                ? '${c[5]}'
                : !isInCurrentMonth
                  ? '${c[6]} opacity-75'
                  : '${c[6]}'
            "
            style="${c[7]}"
          >
            {{ dayPrices[toISODate(date)] ? \`$\${dayPrices[toISODate(date)]}\` : '-' }}
          </small>
        </div>
      </${c[0]}>${s[0]}
    </${c[1]}>
  </div>`,
    `  div.d-flex.justify-content-center
    ${c[1]}.border.rounded(:calendar-date="calendarDate" ${c[9]} ${c[10]} :max-date="new Date(2025, 11, 31)" :min-date="new Date(2022, 0, 1)" range @calendar-date-change="handleCalendarDateChange")
      ${c[0]}(#dayCell="{ date, isInCurrentMonth, isSelected }")
        div.${c[8]}
          div {{ date.toLocaleDateString('${c[4]}', { day: '2-digit' }) }}
          small(
            :class=\`
              isSelected
                ? '${c[5]}'
                : !isInCurrentMonth
                  ? '${c[6]} opacity-75'
                  : '${c[6]}'
            \`
            style="${c[7]}"
          ) {{ dayPrices[toISODate(date)] ? \`$\${dayPrices[toISODate(date)]}\` : '-' }}${s[1]}`,
    4
  ]
].map(([h, p, i]) => [c[17](h, sc[i]), c[18](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    props: [
      { name: 'ariaNavNextMonthLabel', type: 'string', default: "'Next month'", desc: '「下個月」按鈕的 aria-label。' },
      { name: 'ariaNavNextYearLabel', type: 'string', default: "'Next year'", desc: '「下一年」雙箭頭按鈕的 aria-label。' },
      { name: 'ariaNavPrevMonthLabel', type: 'string', default: "'Previous month'", desc: '「上個月」按鈕的 aria-label。' },
      { name: 'ariaNavPrevYearLabel', type: 'string', default: "'Previous year'", desc: '「上一年」雙箭頭按鈕的 aria-label。' },
      { name: 'calendarDate', type: 'Date | string | null', desc: '決定顯示哪個月份／年份的面板；未指定時依序使用 startDate、今天（會被 minDate／maxDate 限縮）。設為 null 會回到預設日期。字串依 selectionType 解析。' },
      { name: 'calendars', type: 'number', default: '1', desc: '並排顯示的月曆面板數量，第 N 個面板顯示 calendarDate 之後第 N 個月（月份檢視為年、年份檢視為 12 年）。' },
      { name: 'dayFormat', type: "'numeric' | '2-digit' | ((date: Date) => string | number)", default: "'numeric'", desc: '日期儲存格的顯示格式；傳入函式時以回傳值作為儲存格內容。有使用 dayCell slot 時以 slot 為主。' },
      { name: 'disabledDates', type: 'Date | Array<Date | [Date, Date] | ((date: Date) => boolean)> | ((date: Date) => boolean)', desc: '停用的日期：單一日期、日期區間 [起, 迄]、判斷函式，或由上述項目組成的陣列。被停用的日期（以及整週／月／季／年全部被停用者）無法選取；範圍選取時若起訖之間含停用日，選取會被清空。' },
      { name: 'endDate', type: 'Date | string | null', desc: '範圍選取的結束日期。字串依 selectionType 解析；改變此 prop 會同步內部狀態並觸發 end-date-change。' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: '每週起始日，0 為週日、1 為週一，依此類推。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '月份、星期、年份與 title／aria-label 使用的語系（BCP 47，例如 \'en-US\'、\'zh-TW\'）。' },
      { name: 'maxDate', type: 'Date | string | null', desc: '可選取的最大日期，超過者停用。字串依 selectionType 解析。' },
      { name: 'minDate', type: 'Date | string | null', desc: '可選取的最小日期，早於者停用。字串依 selectionType 解析。' },
      { name: 'monthFormat', type: "'long' | 'narrow' | 'short' | 'numeric' | '2-digit'", default: "'short'", desc: '月份檢視中月份儲存格的顯示格式。' },
      { name: 'navigation', type: 'boolean', default: 'true', desc: '是否顯示上一個／下一個月與上一年／下一年按鈕，並允許點擊標題的月份／年份切換至月份／年份檢視；設為 false 時兩者皆停用。' },
      { name: 'navYearFirst', type: 'boolean', default: 'false', desc: '標題列的年份顯示在月份之前。' },
      { name: 'range', type: 'boolean', default: 'false', desc: '啟用範圍選取：第一次點擊設定 startDate，第二次點擊設定 endDate。' },
      { name: 'selectEndDate', type: 'boolean', default: 'false', desc: '範圍選取時，下一次點擊是否設定結束日期（true）而非開始日期。內部選取過程會自行切換並透過 select-end-change 通知。' },
      { name: 'selectAdjacementDays', type: 'boolean', default: 'false', desc: '是否允許點選並聚焦上個月／下個月的相鄰日期（需搭配 showAdjacementDays）。' },
      { name: 'selectionType', type: "'day' | 'week' | 'month' | 'quarter' | 'year'", default: "'day'", desc: '選取單位，同時決定初始檢視（日／月／季／年）以及 startDate／endDate 事件的值格式。' },
      { name: 'showAdjacementDays', type: 'boolean', default: 'true', desc: '是否顯示上個月／下個月的相鄰日期；設為 false 則該格留空。' },
      { name: 'showWeekNumber', type: 'boolean', default: 'false', desc: '日檢視左側顯示週次欄（ISO 週次）。' },
      { name: 'startDate', type: 'Date | string | null', desc: '選取的開始日期（單選時即為選取值）。字串依 selectionType 解析；改變此 prop 會同步內部狀態並觸發 start-date-change。' },
      { name: 'weekdayFormat', type: "'long' | 'narrow' | 'short' | number | ((date: Date) => string)", default: '2', desc: '星期標題的格式：字串為 Intl 的 weekday 樣式；數字為取完整星期名稱的前 N 個字元；函式以回傳值作為內容。' },
      { name: 'weekNumbersLabel', type: 'string', desc: '週次欄標題儲存格的文字（需 showWeekNumber）。' },
      { name: 'yearFormat', type: "'numeric' | '2-digit'", default: "'numeric'", desc: '標題列與年份檢視中年份的顯示格式。' }
    ],
    events: [
      { name: 'start-date-change', args: '(date: Date | string | null)', desc: 'startDate 改變時觸發（包含使用者選取，以及 startDate prop 被更新時）。selectionType 為 day 時傳出 Date；week／month／quarter／year 分別傳出 \'2024W15\'、\'2024-02\'、\'2024Q1\'、\'2024\' 格式的字串；清空為 null。' },
      { name: 'end-date-change', args: '(date: Date | string | null)', desc: 'endDate 改變時觸發，值格式同 start-date-change。' },
      { name: 'calendar-date-change', args: "(date: Date, view: 'days' | 'months' | 'quarters' | 'years')", desc: '使用者透過導覽按鈕、鍵盤或切換檢視使顯示的月份／年份改變時觸發，傳出新的面板日期與目前檢視。' },
      { name: 'date-hover', args: '(date: Date | string | null)', desc: '滑鼠移入或聚焦可選取的日期時傳出該日期（格式同 start-date-change），移出或失焦時傳出 null。' },
      { name: 'select-end-change', args: '(selectingEnd: boolean)', desc: '範圍選取時，「下一次點擊是否設定結束日期」改變時觸發。' }
    ],
    slots: [
      { name: 'dayCell', desc: '自訂日檢視的日期儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInCurrentMonth: boolean, isInRange: boolean, isSelected: boolean, isToday: boolean }。' },
      { name: 'monthCell', desc: '自訂月份檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'quarterCell', desc: '自訂季檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'yearCell', desc: '自訂年份檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'navPrevIcon', desc: '取代「上個月」按鈕的圖示。' },
      { name: 'navNextIcon', desc: '取代「下個月」按鈕的圖示。' },
      { name: 'navPrevDoubleIcon', desc: '取代「上一年」雙箭頭按鈕的圖示。' },
      { name: 'navNextDoubleIcon', desc: '取代「下一年」雙箭頭按鈕的圖示。' }
    ]
  }
]
</script>
