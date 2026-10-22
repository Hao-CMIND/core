<template>
  <h2 id="example">Example</h2>
  <h3 id="days">Days</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDateRangePicker label="Date range" locale="en-US" />
      </div>
      <div class="col-sm-6">
        <CDateRangePicker
          start-date="2022/08/03"
          end-date="2022/08/17"
          label="Date range"
          locale="en-US"
        />
      </div>
    </div>
  </TestDocCard>
  <h4 id="vmodel">vModel</h4>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="row mb-3">
      <div class="col-lg-6">
        <CDateRangePicker
          v-model:start-date="vStartDate"
          v-model:end-date="vEndDate"
          label="Date range"
          locale="en-US"
        />
      </div>
    </div>
    <div>
      {{ vStartDate && vStartDate.toLocaleDateString([], options) }} -
      {{ vEndDate && vEndDate.toLocaleDateString([], options) }}
    </div>
  </TestDocCard>
  <h4 id="with-timepicker">With timepicker</h4>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="row">
      <div class="col-lg-7 mb-3">
        <CDateRangePicker locale="en-US" timepicker />
      </div>
      <div class="col-lg-7">
        <CDateRangePicker
          start-date="2022/08/03 02:34:17 AM"
          end-date="2022/09/17 11:29:41 PM"
          locale="en-US"
          timepicker
        />
      </div>
    </div>
  </TestDocCard>
  <h4 id="with-footer">With footer</h4>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDateRangePicker footer locale="en-US" />
      </div>
      <div class="col-sm-6">
        <CDateRangePicker start-date="2022/08/03" end-date="2022/08/17" footer locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="weeks">Weeks</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDateRangePicker label="Date range" locale="en-US" selection-type="week" show-week-number />
      </div>
      <div class="col-sm-6">
        <CDateRangePicker
          start-date="2025W07"
          end-date="2025W12"
          label="Date range"
          locale="en-US"
          selection-type="week"
          show-week-number
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="months">Months</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDateRangePicker label="Date range" locale="en-US" selection-type="month" />
      </div>
      <div class="col-sm-6">
        <CDateRangePicker
          label="Date range"
          locale="en-US"
          selection-type="month"
          start-date="2022-08"
          end-date="2023-05"
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="quarters">Quarters</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDateRangePicker label="Date range" locale="en-US" selection-type="quarter" />
      </div>
      <div class="col-sm-6">
        <CDateRangePicker
          label="Date range"
          locale="en-US"
          selection-type="quarter"
          start-date="2025Q3"
          end-date="2026Q2"
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="years">Years</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDateRangePicker label="Date range" locale="en-US" selection-type="year" />
      </div>
      <div class="col-sm-6">
        <CDateRangePicker
          label="Date range"
          locale="en-US"
          selection-type="year"
          start-date="2022"
          end-date="2028"
        />
      </div>
    </div>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div class="row mb-4">
      <div class="col-lg-6">
        <CDateRangePicker locale="en-US" size="lg" />
      </div>
    </div>
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker locale="en-US" size="sm" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker disabled locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker input-read-only locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="preview-date-on-hover">Preview date on hover</h2>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDateRangePicker label="With preview (default)" locale="en-US" />
      </div>
      <div class="col-sm-6">
        <CDateRangePicker label="Without preview" locale="en-US" :preview-date-on-hover="false" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled-dates">Disabled dates</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker
          :calendar-date="calendarDate"
          :disabled-dates="disabledDates"
          locale="en-US"
          :max-date="maxDate"
          :min-date="minDate"
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="disabling-weekends">Disabling weekends</h3>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker :disabled-dates="disableWeekends" locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="custom-ranges">Custom ranges</h2>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker :ranges="customRanges" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="non-english-locale">Non-english locale</h2>
  <h3 id="auto">Auto</h3>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker />
      </div>
    </div>
  </TestDocCard>
  <h3 id="chinese">Chinese</h3>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker locale="zh-CN" :placeholder="['入住日期', '退房日期']" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="japanese">Japanese</h3>
  <TestDocCard :code="example18Code" :pug-code="example18PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker locale="ja" :placeholder="['日付を選択', '終了日']" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="korean">Korean</h3>
  <TestDocCard :code="example19Code" :pug-code="example19PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDateRangePicker locale="ko" :placeholder="['날짜 선택', '종료일']" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="right-to-left-support">Right to left support</h2>
  <h3 id="hebrew">Hebrew</h3>
  <TestDocCard :code="example20Code" :pug-code="example20PugCode">
    <div class="row" dir="rtl">
      <div class="col-lg-5">
        <CDateRangePicker :placeholder="['בחר תאריך', 'תאריך סיום']" locale="he-IL" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="persian">Persian</h3>
  <TestDocCard :code="example21Code" :pug-code="example21PugCode">
    <div class="row" dir="rtl">
      <div class="col-lg-5">
        <CDateRangePicker locale="fa-IR" :placeholder="['تاریخ شروع', 'تاریخ پایان']" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="custom-formats">Custom formats</h2>
  <TestDocCard :code="example22Code" :pug-code="example22PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDateRangePicker
          start-date="2022/08/03"
          end-date="2022/08/17"
          label="Date range"
          locale="en-US"
          :input-date-parse="(date) => parse(date, 'MMMM dd, yyyy', new Date())"
          :input-date-format="(date) => format(new Date(date), 'MMMM dd, yyyy')"
        />
      </div>
      <div class="col-sm-6">
        <CDateRangePicker
          start-date="2022/08/03"
          end-date="2022/08/17"
          label="Rango de fechas"
          locale="es-ES"
          :placeholder="['Fecha de inicio', 'Fecha de fin']"
          :input-date-parse="(date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es })"
          :input-date-format="(date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })"
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-formats-with-timepicker">With timepicker</h3>
  <TestDocCard :code="example23Code" :pug-code="example23PugCode">
    <div class="row">
      <div class="col-lg-8 mb-3">
        <CDateRangePicker
          start-date="2022/08/03 02:34:17 AM"
          end-date="2022/09/17 11:29:41 PM"
          label="Date range"
          locale="en-US"
          timepicker
          :input-date-parse="(date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date())"
          :input-date-format="(date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')"
        />
      </div>
      <div class="col-lg-8">
        <CDateRangePicker
          start-date="2022/08/03 02:34:17 AM"
          end-date="2022/09/17 11:29:41 PM"
          label="Rango de fechas"
          locale="es-ES"
          :placeholder="['Fecha de inicio', 'Fecha de fin']"
          timepicker
          :input-date-parse="
            (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es })
          "
          :input-date-format="
            (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })
          "
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-formats-weeks">Weeks</h3>
  <TestDocCard :code="example24Code" :pug-code="example24PugCode">
    <div class="row">
      <div class="col-lg-6">
        <CDateRangePicker
          start-date="2022W10"
          end-date="2022W13"
          label="Date range"
          locale="en-US"
          :input-date-parse="
            (date) =>
              parse(date, 'Io RRRR', new Date(), {
                useAdditionalWeekYearTokens: true,
              })
          "
          :input-date-format="(date) => format(new Date(date), 'Io RRRR')"
          selection-type="week"
          show-week-number
        />
      </div>
      <div class="col-lg-6">
        <CDateRangePicker
          start-date="2022W10"
          end-date="2022W13"
          label="Rango de fechas"
          locale="es-ES"
          :input-date-parse="
            (date) =>
              parse(date, 'Io RRRR', new Date(), {
                locale: es,
                useAdditionalWeekYearTokens: true,
              })
          "
          :input-date-format="(date) => format(new Date(date), 'Io RRRR', { locale: es })"
          selection-type="week"
          show-week-number
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-formats-months">Months</h3>
  <TestDocCard :code="example25Code" :pug-code="example25PugCode">
    <div class="row">
      <div class="col-lg-6">
        <CDateRangePicker
          start-date="2022-08"
          end-date="2023-04"
          label="Date range"
          locale="en-US"
          :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date())"
          :input-date-format="(date) => format(new Date(date), 'MMM yyyy')"
          selection-type="month"
        />
      </div>
      <div class="col-lg-6">
        <CDateRangePicker
          start-date="2022-08"
          end-date="2023-04"
          label="Rango de fechas"
          locale="es-ES"
          :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date(), { locale: es })"
          :input-date-format="(date) => format(new Date(date), 'MMM yyyy', { locale: es })"
          selection-type="month"
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-formats-years">Years</h3>
  <TestDocCard :code="example26Code" :pug-code="example26PugCode">
    <div class="row">
      <div class="col-lg-6">
        <CDateRangePicker
          start-date="2022"
          end-date="2024"
          label="Date range"
          locale="en-US"
          :input-date-parse="(date) => parse(date, 'yy', new Date())"
          :input-date-format="(date) => format(new Date(date), 'yy')"
          selection-type="year"
        />
      </div>
      <div class="col-lg-6">
        <CDateRangePicker
          start-date="2022"
          end-date="2024"
          label="Rango de fechas"
          locale="es-ES"
          :input-date-parse="(date) => parse(date, 'yy', new Date(), { locale: es })"
          :input-date-format="(date) => format(new Date(date), 'yy', { locale: es })"
          selection-type="year"
        />
      </div>
    </div>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import { ref } from 'vue'
import CDateRangePicker from '@/coreui/components/CDateRangePicker.vue'
// UNAVAILABLE module (not installed): import { format, parse } from 'date-fns'
// UNAVAILABLE module (not installed): import { es } from 'date-fns/locale'

// example 2
const vStartDate = ref(new Date(2022, 2, 1))
const vEndDate = ref(new Date(2022, 2, 7))
const options = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
}

// example 13
const calendarDate = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)],
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)

// example 14
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)
}

// example 15
const customRanges = {
  Today: [new Date(), new Date()],
  Yesterday: [
    new Date(new Date().setDate(new Date().getDate() - 1)),
    new Date(new Date().setDate(new Date().getDate() - 1)),
  ],
  'Last 7 Days': [new Date(new Date().setDate(new Date().getDate() - 6)), new Date(new Date())],
  'Last 30 Days': [new Date(new Date().setDate(new Date().getDate() - 29)), new Date(new Date())],
  'This Month': [
    new Date(new Date().setDate(1)),
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
  ],
  'Last Month': [
    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
    new Date(new Date().getFullYear(), new Date().getMonth(), 0),
  ],
}

// local replacement for the not-installed `date-fns` (`format`, `parse`) and `date-fns/locale` (`es`).
// Only the tokens used by the examples are supported: yyyy yy MMMM MMM dd h mm ss a Io RRRR
const es = { code: 'es-ES' }
const FNS_TOKENS = /yyyy|yy|MMMM|MMM|dd|Io|RRRR|mm|ss|h|a/g
const fnsLocale = (options) => options?.locale?.code ?? 'en-US'
const fnsMonths = (locale, month) =>
  Array.from({ length: 12 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { month }).format(new Date(2000, i, 1)),
  )
const fnsEscape = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const fnsOrdinal = (n, locale) =>
  locale.startsWith('es')
    ? `${n}º`
    : `${n}${['th', 'st', 'nd', 'rd'][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10 < 4 ? n % 10 : 0]}`
const fnsMonday = (date) => {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  return d
}
const fnsIsoWeek = (date) => {
  const thursday = fnsMonday(date)
  thursday.setDate(thursday.getDate() + 3)
  const week1 = fnsMonday(new Date(thursday.getFullYear(), 0, 4))
  return {
    week: 1 + Math.round((thursday - week1) / 864e5 / 7),
    year: thursday.getFullYear(),
  }
}
const format = (date, pattern, options) => {
  const locale = fnsLocale(options)
  const { week, year } = fnsIsoWeek(date)
  const pad = (n, len = 2) => String(n).padStart(len, '0')
  const values = {
    yyyy: () => pad(date.getFullYear(), 4),
    yy: () => pad(date.getFullYear() % 100),
    MMMM: () => fnsMonths(locale, 'long')[date.getMonth()],
    MMM: () => fnsMonths(locale, 'short')[date.getMonth()],
    dd: () => pad(date.getDate()),
    h: () => String(date.getHours() % 12 || 12),
    mm: () => pad(date.getMinutes()),
    ss: () => pad(date.getSeconds()),
    a: () => (date.getHours() < 12 ? 'AM' : 'PM'),
    Io: () => fnsOrdinal(week, locale),
    RRRR: () => String(year),
  }
  return pattern.replace(FNS_TOKENS, (token) => values[token]())
}
const parse = (text, pattern, reference = new Date(), options) => {
  const locale = fnsLocale(options)
  const names = { MMMM: fnsMonths(locale, 'long'), MMM: fnsMonths(locale, 'short') }
  const tokens = []
  let source = ''
  let last = 0
  for (const match of pattern.matchAll(FNS_TOKENS)) {
    const token = match[0]
    source += fnsEscape(pattern.slice(last, match.index))
    last = match.index + token.length
    tokens.push(token)
    source +=
      token === 'yyyy' || token === 'RRRR'
        ? '(\\d{4})'
        : token === 'MMMM' || token === 'MMM'
          ? `(${names[token].map(fnsEscape).join('|')})`
          : token === 'a'
            ? '(AM|PM)'
            : token === 'Io'
              ? '(\\d{1,2})(?:st|nd|rd|th|º)'
              : '(\\d{1,2})'
  }
  source += fnsEscape(pattern.slice(last))
  const found = new RegExp(`^\\s*${source}\\s*$`, 'i').exec(String(text))
  const invalid = new Date(Number.NaN)
  if (!found) return invalid

  let year = reference.getFullYear()
  let month = 0
  let day = 1
  let hours = 0
  let minutes = 0
  let seconds = 0
  let pm = false
  let week = null
  tokens.forEach((token, i) => {
    const value = found[i + 1]
    if (token === 'yyyy' || token === 'RRRR') year = Number(value)
    else if (token === 'yy') {
      const rangeEnd = reference.getFullYear() + 50
      year = Number(value) + Math.floor(rangeEnd / 100) * 100 - (Number(value) >= rangeEnd % 100 ? 100 : 0)
    } else if (token === 'MMMM' || token === 'MMM')
      month = names[token].findIndex((name) => name.toLowerCase() === value.toLowerCase())
    else if (token === 'dd') day = Number(value)
    else if (token === 'h') hours = Number(value) % 12
    else if (token === 'mm') minutes = Number(value)
    else if (token === 'ss') seconds = Number(value)
    else if (token === 'a') pm = value.toUpperCase() === 'PM'
    else if (token === 'Io') week = Number(value)
  })
  if (pm) hours += 12

  if (week !== null) {
    const monday = fnsMonday(new Date(year, 0, 4))
    monday.setDate(monday.getDate() + (week - 1) * 7)
    return monday
  }
  const result = new Date(year, month, day, hours, minutes, seconds)
  return result.getMonth() === month && result.getDate() === day ? result : invalid
}

// ---- example code: generated verbatim from doc/date-range-picker.md; do not edit by hand ----
const example1Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDateRangePicker label="Date range" locale="en-US" />
    </div>
    <div class="col-sm-6">
      <CDateRangePicker
        start-date="2022/08/03"
        end-date="2022/08/17"
        label="Date range"
        locale="en-US"
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDateRangePicker(label="Date range" locale="en-US")
    div.col-sm-6
      CDateRangePicker(
        start-date="2022/08/03"
        end-date="2022/08/17"
        label="Date range"
        locale="en-US"
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <div class="row mb-3">
    <div class="col-lg-6">
      <CDateRangePicker
        v-model:start-date="vStartDate"
        v-model:end-date="vEndDate"
        label="Date range"
        locale="en-US"
      />
    </div>
  </div>
  <div>
    {{ vStartDate && vStartDate.toLocaleDateString([], options) }} -
    {{ vEndDate && vEndDate.toLocaleDateString([], options) }}
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { ref } from 'vue'
const vStartDate = ref(new Date(2022, 2, 1))
const vEndDate = ref(new Date(2022, 2, 7))
const options = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
}
<\/script>`

const example2PugCode = `<template lang="pug">
  div.row.mb-3
    div.col-lg-6
      CDateRangePicker(
        v-model:start-date="vStartDate"
        v-model:end-date="vEndDate"
        label="Date range"
        locale="en-US"
      )
  div
    | {{ vStartDate && vStartDate.toLocaleDateString([], options) }} - {{ vEndDate && vEndDate.toLocaleDateString([], options) }}
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { ref } from 'vue'
const vStartDate = ref(new Date(2022, 2, 1))
const vEndDate = ref(new Date(2022, 2, 7))
const options = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
}
<\/script>`

const example3Code = `<template>
  <div class="row">
    <div class="col-lg-7 mb-3">
      <CDateRangePicker locale="en-US" timepicker />
    </div>
    <div class="col-lg-7">
      <CDateRangePicker
        start-date="2022/08/03 02:34:17 AM"
        end-date="2022/09/17 11:29:41 PM"
        locale="en-US"
        timepicker
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.row
    div.col-lg-7.mb-3
      CDateRangePicker(locale="en-US" timepicker)
    div.col-lg-7
      CDateRangePicker(
        start-date="2022/08/03 02:34:17 AM"
        end-date="2022/09/17 11:29:41 PM"
        locale="en-US"
        timepicker
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDateRangePicker footer locale="en-US" />
    </div>
    <div class="col-sm-6">
      <CDateRangePicker start-date="2022/08/03" end-date="2022/08/17" footer locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDateRangePicker(footer locale="en-US")
    div.col-sm-6
      CDateRangePicker(start-date="2022/08/03" end-date="2022/08/17" footer locale="en-US")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDateRangePicker label="Date range" locale="en-US" selection-type="week" show-week-number />
    </div>
    <div class="col-sm-6">
      <CDateRangePicker
        start-date="2025W07"
        end-date="2025W12"
        label="Date range"
        locale="en-US"
        selection-type="week"
        show-week-number
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDateRangePicker(label="Date range" locale="en-US" selection-type="week" show-week-number)
    div.col-sm-6
      CDateRangePicker(
        start-date="2025W07"
        end-date="2025W12"
        label="Date range"
        locale="en-US"
        selection-type="week"
        show-week-number
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDateRangePicker label="Date range" locale="en-US" selection-type="month" />
    </div>
    <div class="col-sm-6">
      <CDateRangePicker
        label="Date range"
        locale="en-US"
        selection-type="month"
        start-date="2022-08"
        end-date="2023-05"
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example6PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDateRangePicker(label="Date range" locale="en-US" selection-type="month")
    div.col-sm-6
      CDateRangePicker(
        label="Date range"
        locale="en-US"
        selection-type="month"
        start-date="2022-08"
        end-date="2023-05"
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example7Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDateRangePicker label="Date range" locale="en-US" selection-type="quarter" />
    </div>
    <div class="col-sm-6">
      <CDateRangePicker
        label="Date range"
        locale="en-US"
        selection-type="quarter"
        start-date="2025Q3"
        end-date="2026Q2"
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example7PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDateRangePicker(label="Date range" locale="en-US" selection-type="quarter")
    div.col-sm-6
      CDateRangePicker(
        label="Date range"
        locale="en-US"
        selection-type="quarter"
        start-date="2025Q3"
        end-date="2026Q2"
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDateRangePicker label="Date range" locale="en-US" selection-type="year" />
    </div>
    <div class="col-sm-6">
      <CDateRangePicker
        label="Date range"
        locale="en-US"
        selection-type="year"
        start-date="2022"
        end-date="2028"
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example8PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDateRangePicker(label="Date range" locale="en-US" selection-type="year")
    div.col-sm-6
      CDateRangePicker(
        label="Date range"
        locale="en-US"
        selection-type="year"
        start-date="2022"
        end-date="2028"
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example9Code = `<template>
  <div class="row mb-4">
    <div class="col-lg-6">
      <CDateRangePicker locale="en-US" size="lg" />
    </div>
  </div>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker locale="en-US" size="sm" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example9PugCode = `<template lang="pug">
  div.row.mb-4
    div.col-lg-6
      CDateRangePicker(locale="en-US" size="lg")
  div.row
    div.col-lg-5
      CDateRangePicker(locale="en-US" size="sm")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example10Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker disabled locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example10PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker(disabled locale="en-US")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example11Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker input-read-only locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example11PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker(input-read-only locale="en-US")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example12Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDateRangePicker label="With preview (default)" locale="en-US" />
    </div>
    <div class="col-sm-6">
      <CDateRangePicker label="Without preview" locale="en-US" :preview-date-on-hover="false" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example12PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDateRangePicker(label="With preview (default)" locale="en-US")
    div.col-sm-6
      CDateRangePicker(label="Without preview" locale="en-US" :preview-date-on-hover="false")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example13Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker
        :calendar-date="calendarDate"
        :disabled-dates="disabledDates"
        locale="en-US"
        :max-date="maxDate"
        :min-date="minDate"
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
const calendarDate = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)],
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)
<\/script>`

const example13PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker(
        :calendar-date="calendarDate"
        :disabled-dates="disabledDates"
        locale="en-US"
        :max-date="maxDate"
        :min-date="minDate"
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
const calendarDate = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)],
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)
<\/script>`

const example14Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker :disabled-dates="disableWeekends" locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)
}
<\/script>`

const example14PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker(:disabled-dates="disableWeekends" locale="en-US")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)
}
<\/script>`

const example15Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker :ranges="customRanges" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
const customRanges = {
  Today: [new Date(), new Date()],
  Yesterday: [
    new Date(new Date().setDate(new Date().getDate() - 1)),
    new Date(new Date().setDate(new Date().getDate() - 1)),
  ],
  'Last 7 Days': [new Date(new Date().setDate(new Date().getDate() - 6)), new Date(new Date())],
  'Last 30 Days': [new Date(new Date().setDate(new Date().getDate() - 29)), new Date(new Date())],
  'This Month': [
    new Date(new Date().setDate(1)),
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
  ],
  'Last Month': [
    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
    new Date(new Date().getFullYear(), new Date().getMonth(), 0),
  ],
}
<\/script>`

const example15PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker(:ranges="customRanges")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
const customRanges = {
  Today: [new Date(), new Date()],
  Yesterday: [
    new Date(new Date().setDate(new Date().getDate() - 1)),
    new Date(new Date().setDate(new Date().getDate() - 1)),
  ],
  'Last 7 Days': [new Date(new Date().setDate(new Date().getDate() - 6)), new Date(new Date())],
  'Last 30 Days': [new Date(new Date().setDate(new Date().getDate() - 29)), new Date(new Date())],
  'This Month': [
    new Date(new Date().setDate(1)),
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
  ],
  'Last Month': [
    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
    new Date(new Date().getFullYear(), new Date().getMonth(), 0),
  ],
}
<\/script>`

const example16Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example16PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example17Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker locale="zh-CN" :placeholder="['入住日期', '退房日期']" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example17PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker(locale="zh-CN" :placeholder="['入住日期', '退房日期']")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example18Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker locale="ja" :placeholder="['日付を選択', '終了日']" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example18PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker(locale="ja" :placeholder="['日付を選択', '終了日']")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example19Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDateRangePicker locale="ko" :placeholder="['날짜 선택', '종료일']" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example19PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDateRangePicker(locale="ko" :placeholder="['날짜 선택', '종료일']")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example20Code = `<template>
  <div class="row" dir="rtl">
    <div class="col-lg-5">
      <CDateRangePicker :placeholder="['בחר תאריך', 'תאריך סיום']" locale="he-IL" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example20PugCode = `<template lang="pug">
  div.row(dir="rtl")
    div.col-lg-5
      CDateRangePicker(:placeholder="['בחר תאריך', 'תאריך סיום']" locale="he-IL")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example21Code = `<template>
  <div class="row" dir="rtl">
    <div class="col-lg-5">
      <CDateRangePicker locale="fa-IR" :placeholder="['تاریخ شروع', 'تاریخ پایان']" />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example21PugCode = `<template lang="pug">
  div.row(dir="rtl")
    div.col-lg-5
      CDateRangePicker(locale="fa-IR" :placeholder="['تاریخ شروع', 'تاریخ پایان']")
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
<\/script>`

const example22Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDateRangePicker
        start-date="2022/08/03"
        end-date="2022/08/17"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'MMMM dd, yyyy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMMM dd, yyyy')"
      />
    </div>
    <div class="col-sm-6">
      <CDateRangePicker
        start-date="2022/08/03"
        end-date="2022/08/17"
        label="Rango de fechas"
        locale="es-ES"
        :placeholder="['Fecha de inicio', 'Fecha de fin']"
        :input-date-parse="(date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })"
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example22PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDateRangePicker(
        start-date="2022/08/03"
        end-date="2022/08/17"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'MMMM dd, yyyy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMMM dd, yyyy')"
      )
    div.col-sm-6
      CDateRangePicker(
        start-date="2022/08/03"
        end-date="2022/08/17"
        label="Rango de fechas"
        locale="es-ES"
        :placeholder="['Fecha de inicio', 'Fecha de fin']"
        :input-date-parse="(date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })"
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example23Code = `<template>
  <div class="row">
    <div class="col-lg-8 mb-3">
      <CDateRangePicker
        start-date="2022/08/03 02:34:17 AM"
        end-date="2022/09/17 11:29:41 PM"
        label="Date range"
        locale="en-US"
        timepicker
        :input-date-parse="(date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')"
      />
    </div>
    <div class="col-lg-8">
      <CDateRangePicker
        start-date="2022/08/03 02:34:17 AM"
        end-date="2022/09/17 11:29:41 PM"
        label="Rango de fechas"
        locale="es-ES"
        :placeholder="['Fecha de inicio', 'Fecha de fin']"
        timepicker
        :input-date-parse="
          (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es })
        "
        :input-date-format="
          (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })
        "
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example23PugCode = `<template lang="pug">
  div.row
    div.col-lg-8.mb-3
      CDateRangePicker(
        start-date="2022/08/03 02:34:17 AM"
        end-date="2022/09/17 11:29:41 PM"
        label="Date range"
        locale="en-US"
        timepicker
        :input-date-parse="(date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')"
      )
    div.col-lg-8
      CDateRangePicker(
        start-date="2022/08/03 02:34:17 AM"
        end-date="2022/09/17 11:29:41 PM"
        label="Rango de fechas"
        locale="es-ES"
        :placeholder="['Fecha de inicio', 'Fecha de fin']"
        timepicker
        :input-date-parse=\`
              (date) => parse(date, 'yyyy MMM dd h:mm:ss a', new Date(), { locale: es })
            \`
        :input-date-format=\`
              (date) => format(new Date(date), 'yyyy MMM dd h:mm:ss a', { locale: es })
            \`
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example24Code = `<template>
  <div class="row">
    <div class="col-lg-6">
      <CDateRangePicker
        start-date="2022W10"
        end-date="2022W13"
        label="Date range"
        locale="en-US"
        :input-date-parse="
          (date) =>
            parse(date, 'Io RRRR', new Date(), {
              useAdditionalWeekYearTokens: true,
            })
        "
        :input-date-format="(date) => format(new Date(date), 'Io RRRR')"
        selection-type="week"
        show-week-number
      />
    </div>
    <div class="col-lg-6">
      <CDateRangePicker
        start-date="2022W10"
        end-date="2022W13"
        label="Rango de fechas"
        locale="es-ES"
        :input-date-parse="
          (date) =>
            parse(date, 'Io RRRR', new Date(), {
              locale: es,
              useAdditionalWeekYearTokens: true,
            })
        "
        :input-date-format="(date) => format(new Date(date), 'Io RRRR', { locale: es })"
        selection-type="week"
        show-week-number
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example24PugCode = `<template lang="pug">
  div.row
    div.col-lg-6
      CDateRangePicker(
        start-date="2022W10"
        end-date="2022W13"
        label="Date range"
        locale="en-US"
        :input-date-parse=\`
              (date) =>
                parse(date, 'Io RRRR', new Date(), {
                  useAdditionalWeekYearTokens: true,
                })
            \`
        :input-date-format="(date) => format(new Date(date), 'Io RRRR')"
        selection-type="week"
        show-week-number
      )
    div.col-lg-6
      CDateRangePicker(
        start-date="2022W10"
        end-date="2022W13"
        label="Rango de fechas"
        locale="es-ES"
        :input-date-parse=\`
              (date) =>
                parse(date, 'Io RRRR', new Date(), {
                  locale: es,
                  useAdditionalWeekYearTokens: true,
                })
            \`
        :input-date-format="(date) => format(new Date(date), 'Io RRRR', { locale: es })"
        selection-type="week"
        show-week-number
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example25Code = `<template>
  <div class="row">
    <div class="col-lg-6">
      <CDateRangePicker
        start-date="2022-08"
        end-date="2023-04"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMM yyyy')"
        selection-type="month"
      />
    </div>
    <div class="col-lg-6">
      <CDateRangePicker
        start-date="2022-08"
        end-date="2023-04"
        label="Rango de fechas"
        locale="es-ES"
        :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'MMM yyyy', { locale: es })"
        selection-type="month"
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example25PugCode = `<template lang="pug">
  div.row
    div.col-lg-6
      CDateRangePicker(
        start-date="2022-08"
        end-date="2023-04"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMM yyyy')"
        selection-type="month"
      )
    div.col-lg-6
      CDateRangePicker(
        start-date="2022-08"
        end-date="2023-04"
        label="Rango de fechas"
        locale="es-ES"
        :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'MMM yyyy', { locale: es })"
        selection-type="month"
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example26Code = `<template>
  <div class="row">
    <div class="col-lg-6">
      <CDateRangePicker
        start-date="2022"
        end-date="2024"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'yy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'yy')"
        selection-type="year"
      />
    </div>
    <div class="col-lg-6">
      <CDateRangePicker
        start-date="2022"
        end-date="2024"
        label="Rango de fechas"
        locale="es-ES"
        :input-date-parse="(date) => parse(date, 'yy', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'yy', { locale: es })"
        selection-type="year"
      />
    </div>
  </div>
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example26PugCode = `<template lang="pug">
  div.row
    div.col-lg-6
      CDateRangePicker(
        start-date="2022"
        end-date="2024"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'yy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'yy')"
        selection-type="year"
      )
    div.col-lg-6
      CDateRangePicker(
        start-date="2022"
        end-date="2024"
        label="Rango de fechas"
        locale="es-ES"
        :input-date-parse="(date) => parse(date, 'yy', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'yy', { locale: es })"
        selection-type="year"
      )
</template>

<script setup>
import { CDateRangePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

</script>
