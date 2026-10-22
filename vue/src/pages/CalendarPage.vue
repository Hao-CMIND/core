<template>
  <h2 id="example">Example</h2>
  <h3 id="days">Days</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" locale="en-US" start-date="2024/02/13" />
    </div>
  </TestDocCard>
  <h3 id="weeks">Weeks</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar
        class="border rounded"
        locale="en-US"
        selection-type="week"
        show-week-number
        start-date="2024W15"
      />
    </div>
  </TestDocCard>
  <h3 id="months">Months</h3>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" locale="en-US" selection-type="month" start-date="2024-2" />
    </div>
  </TestDocCard>
  <h3 id="quarters">Quarters</h3>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" locale="en-US" selection-type="quarter" start-date="2024Q1" />
    </div>
  </TestDocCard>
  <h3 id="years">Years</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" locale="en-US" selection-type="year" start-date="2024" />
    </div>
  </TestDocCard>
  <h2 id="multiple-calendar-panels">Multiple calendar panels</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar :calendars="2" class="border rounded" locale="en-US" />
    </div>
  </TestDocCard>
  <h2 id="range-selection">Range selection</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar
        :calendars="2"
        class="border rounded"
        end-date="2022/09/08"
        locale="en-US"
        range
        start-date="2022/08/23"
      />
    </div>
  </TestDocCard>
  <h2 id="disabled-dates">Disabled dates</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar
        :calendar-date="calendarDate8"
        :calendars="2"
        class="border rounded"
        :disabled-dates="disabledDates"
        locale="en-US"
        :max-date="maxDate"
        :min-date="minDate"
        range
      />
    </div>
  </TestDocCard>
  <h3 id="disabling-weekends">Disabling weekends</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar
        :calendars="2"
        class="border rounded"
        :disabled-dates="disableWeekends9"
        locale="en-US"
        range
      />
    </div>
  </TestDocCard>
  <h3 id="combining-functions-and-specific-dates">Combining functions and specific dates</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar
        :calendar-date="new Date(2024, 10, 1)"
        :calendars="2"
        class="border rounded"
        :disabled-dates="[disableWeekends10, ...specificDates]"
        locale="en-US"
        range
      />
    </div>
  </TestDocCard>
  <h2 id="non-english-locale">Non-english locale</h2>
  <h3 id="auto">Auto</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" />
    </div>
  </TestDocCard>
  <h3 id="chinese">Chinese</h3>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" locale="zh-CN" />
    </div>
  </TestDocCard>
  <h3 id="japanese">Japanese</h3>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" locale="ja" />
    </div>
  </TestDocCard>
  <h3 id="korean">Korean</h3>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" locale="ko" />
    </div>
  </TestDocCard>
  <h2 id="right-to-left-support">Right to left support</h2>
  <h3 id="hebrew">Hebrew</h3>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <div class="d-flex justify-content-center" dir="rtl">
      <CCalendar class="border rounded" locale="he-IL" />
    </div>
  </TestDocCard>
  <h3 id="persian">Persian</h3>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar class="border rounded" locale="fa-IR" />
    </div>
  </TestDocCard>
  <h2 id="custom-cell-rendering">Custom cell rendering</h2>
  <h3 id="pricing-calendar-with-custom-cells">Pricing calendar with custom cells</h3>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <div class="d-flex justify-content-center">
      <CCalendar
        :calendar-date="calendarDate17"
        :calendars="2"
        class="border rounded"
        locale="en-US"
        :max-date="new Date(2025, 11, 31)"
        :min-date="new Date(2022, 0, 1)"
        range
        @calendar-date-change="handleCalendarDateChange"
      >
        <template #dayCell="{ date, isInCurrentMonth, isSelected }">
          <div class="py-1">
            <div>{{ date.toLocaleDateString('en-US', { day: '2-digit' }) }}</div>
            <small
              :class="
                isSelected
                  ? 'text-reset'
                  : !isInCurrentMonth
                    ? 'text-body-tertiary opacity-75'
                    : 'text-body-tertiary'
              "
              style="font-size: 0.75rem"
            >
              {{ dayPrices[toISODate(date)] ? `$${dayPrices[toISODate(date)]}` : '-' }}
            </small>
          </div>
        </template>
        <template #monthCell="{ date, isSelected }">
          <div class="py-1">
            <div>{{ date.toLocaleDateString('en-US', { month: 'short' }) }}</div>
            <small
              :class="isSelected ? 'text-reset' : 'text-body-tertiary'"
              style="font-size: 0.75rem"
            >
              {{
                monthRanges[monthKey(date.getFullYear(), date.getMonth())]
                  ? `$${monthRanges[monthKey(date.getFullYear(), date.getMonth())].min}-$${monthRanges[monthKey(date.getFullYear(), date.getMonth())].max}`
                  : '-'
              }}
            </small>
          </div>
        </template>
        <template #yearCell="{ date, isSelected }">
          <div class="py-1">
            <div>{{ date.getFullYear() }}</div>
            <small
              :class="isSelected ? 'text-reset' : 'text-body-tertiary'"
              style="font-size: 0.75rem"
            >
              {{
                yearRanges[yearKey(date.getFullYear())]
                  ? `$${yearRanges[yearKey(date.getFullYear())].min}-$${yearRanges[yearKey(date.getFullYear())].max}`
                  : '-'
              }}
            </small>
          </div>
        </template>
      </CCalendar>
    </div>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import { ref, onMounted } from 'vue'
import CCalendar from '@/coreui/components/CCalendar.vue'

// example 8 (renamed: calendarDate->calendarDate8)
const calendarDate8 = new Date(2022, 2, 1)
const disabledDates = [
  [new Date(2022, 2, 4), new Date(2022, 2, 7)],
  new Date(2022, 2, 16),
  new Date(2022, 3, 16),
  [new Date(2022, 4, 2), new Date(2022, 4, 8)],
]
const maxDate = new Date(2022, 5, 0)
const minDate = new Date(2022, 1, 1)

// example 9 (renamed: disableWeekends->disableWeekends9)
const disableWeekends9 = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}

// example 10 (renamed: disableWeekends->disableWeekends10)
const disableWeekends10 = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}

const specificDates = [new Date(2024, 10, 25), new Date(2024, 11, 4), new Date(2024, 11, 12)]

// example 17 (renamed: calendarDate->calendarDate17)
const calendarDate17 = ref(new Date(2025, 0, 1))

const dayPrices = ref({})
const monthRanges = ref({})
const yearRanges = ref({})

const fetchedKeys = new Set()
const inFlightKeys = new Set()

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

// ---- example code: generated verbatim from doc/calendar.md; do not edit by hand ----
const example1Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" locale="en-US" start-date="2024/02/13" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(locale="en-US" start-date="2024/02/13")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar
      class="border rounded"
      locale="en-US"
      selection-type="week"
      show-week-number
      start-date="2024W15"
    />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example2PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(
      locale="en-US"
      selection-type="week"
      show-week-number
      start-date="2024W15"
    )
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example3Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" locale="en-US" selection-type="month" start-date="2024-2" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(locale="en-US" selection-type="month" start-date="2024-2")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" locale="en-US" selection-type="quarter" start-date="2024Q1" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(locale="en-US" selection-type="quarter" start-date="2024Q1")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" locale="en-US" selection-type="year" start-date="2024" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(locale="en-US" selection-type="year" start-date="2024")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar :calendars="2" class="border rounded" locale="en-US" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example6PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(:calendars="2" locale="en-US")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example7Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar
      :calendars="2"
      class="border rounded"
      end-date="2022/09/08"
      locale="en-US"
      range
      start-date="2022/08/23"
    />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example7PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(
      :calendars="2"
      end-date="2022/09/08"
      locale="en-US"
      range
      start-date="2022/08/23"
    )
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar
      :calendar-date="calendarDate"
      :calendars="2"
      class="border rounded"
      :disabled-dates="disabledDates"
      locale="en-US"
      :max-date="maxDate"
      :min-date="minDate"
      range
    />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'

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

const example8PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(
      :calendar-date="calendarDate"
      :calendars="2"
      :disabled-dates="disabledDates"
      locale="en-US"
      :max-date="maxDate"
      :min-date="minDate"
      range
    )
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'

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

const example9Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar
      :calendars="2"
      class="border rounded"
      :disabled-dates="disableWeekends"
      locale="en-US"
      range
    />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'

const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}
<\/script>`

const example9PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(
      :calendars="2"
      :disabled-dates="disableWeekends"
      locale="en-US"
      range
    )
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'

const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}
<\/script>`

const example10Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar
      :calendar-date="new Date(2024, 10, 1)"
      :calendars="2"
      class="border rounded"
      :disabled-dates="[disableWeekends, ...specificDates]"
      locale="en-US"
      range
    />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'

const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}

const specificDates = [new Date(2024, 10, 25), new Date(2024, 11, 4), new Date(2024, 11, 12)]
<\/script>`

const example10PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(
      :calendar-date="new Date(2024, 10, 1)"
      :calendars="2"
      :disabled-dates="[disableWeekends, ...specificDates]"
      locale="en-US"
      range
    )
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'

const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6
}

const specificDates = [new Date(2024, 10, 25), new Date(2024, 11, 4), new Date(2024, 11, 12)]
<\/script>`

const example11Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example11PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example12Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" locale="zh-CN" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example12PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(locale="zh-CN")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example13Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" locale="ja" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example13PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(locale="ja")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example14Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" locale="ko" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example14PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(locale="ko")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example15Code = `<template>
  <div class="d-flex justify-content-center" dir="rtl">
    <CCalendar class="border rounded" locale="he-IL" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example15PugCode = `<template lang="pug">
  div.d-flex.justify-content-center(dir="rtl")
    CCalendar.border.rounded(locale="he-IL")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example16Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar class="border rounded" locale="fa-IR" />
  </div>
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example16PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(locale="fa-IR")
</template>

<script setup>
import { CCalendar } from '@coreui/vue-pro'
<\/script>`

const example17Code = `<template>
  <div class="d-flex justify-content-center">
    <CCalendar
      :calendar-date="calendarDate"
      :calendars="2"
      class="border rounded"
      locale="en-US"
      :max-date="new Date(2025, 11, 31)"
      :min-date="new Date(2022, 0, 1)"
      range
      @calendar-date-change="handleCalendarDateChange"
    >
      <template #dayCell="{ date, isInCurrentMonth, isSelected }">
        <div class="py-1">
          <div>{{ date.toLocaleDateString('en-US', { day: '2-digit' }) }}</div>
          <small
            :class="
              isSelected
                ? 'text-reset'
                : !isInCurrentMonth
                  ? 'text-body-tertiary opacity-75'
                  : 'text-body-tertiary'
            "
            style="font-size: 0.75rem"
          >
            {{ dayPrices[toISODate(date)] ? \`$\${dayPrices[toISODate(date)]}\` : '-' }}
          </small>
        </div>
      </template>
      <template #monthCell="{ date, isSelected }">
        <div class="py-1">
          <div>{{ date.toLocaleDateString('en-US', { month: 'short' }) }}</div>
          <small
            :class="isSelected ? 'text-reset' : 'text-body-tertiary'"
            style="font-size: 0.75rem"
          >
            {{
              monthRanges[monthKey(date.getFullYear(), date.getMonth())]
                ? \`$\${monthRanges[monthKey(date.getFullYear(), date.getMonth())].min}-$\${monthRanges[monthKey(date.getFullYear(), date.getMonth())].max}\`
                : '-'
            }}
          </small>
        </div>
      </template>
      <template #yearCell="{ date, isSelected }">
        <div class="py-1">
          <div>{{ date.getFullYear() }}</div>
          <small
            :class="isSelected ? 'text-reset' : 'text-body-tertiary'"
            style="font-size: 0.75rem"
          >
            {{
              yearRanges[yearKey(date.getFullYear())]
                ? \`$\${yearRanges[yearKey(date.getFullYear())].min}-$\${yearRanges[yearKey(date.getFullYear())].max}\`
                : '-'
            }}
          </small>
        </div>
      </template>
    </CCalendar>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CCalendar } from '@coreui/vue-pro'

const calendarDate = ref(new Date(2025, 0, 1))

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
})
<\/script>`

// pug: generated by html2pug (no previous hand-written pug matched this md example) - review it
const example17PugCode = `<template lang="pug">
  div.d-flex.justify-content-center
    CCalendar.border.rounded(:calendar-date="calendarDate" :calendars="2" locale="en-US" :max-date="new Date(2025, 11, 31)" :min-date="new Date(2022, 0, 1)" range @calendar-date-change="handleCalendarDateChange")
      template(#dayCell="{ date, isInCurrentMonth, isSelected }")
        div.py-1
          div {{ date.toLocaleDateString('en-US', { day: '2-digit' }) }}
          small(
            :class=\`
              isSelected
                ? 'text-reset'
                : !isInCurrentMonth
                  ? 'text-body-tertiary opacity-75'
                  : 'text-body-tertiary'
            \`
            style="font-size: 0.75rem"
          ) {{ dayPrices[toISODate(date)] ? \`$\${dayPrices[toISODate(date)]}\` : '-' }}
      template(#monthCell="{ date, isSelected }")
        div.py-1
          div {{ date.toLocaleDateString('en-US', { month: 'short' }) }}
          small(:class="isSelected ? 'text-reset' : 'text-body-tertiary'" style="font-size: 0.75rem")
            | {{
            |   monthRanges[monthKey(date.getFullYear(), date.getMonth())]
            |     ? \`$\${monthRanges[monthKey(date.getFullYear(), date.getMonth())].min}-$\${monthRanges[monthKey(date.getFullYear(), date.getMonth())].max}\`
            |     : '-'
            | }}
      template(#yearCell="{ date, isSelected }")
        div.py-1
          div {{ date.getFullYear() }}
          small(:class="isSelected ? 'text-reset' : 'text-body-tertiary'" style="font-size: 0.75rem")
            | {{
            |   yearRanges[yearKey(date.getFullYear())]
            |     ? \`$\${yearRanges[yearKey(date.getFullYear())].min}-$\${yearRanges[yearKey(date.getFullYear())].max}\`
            |     : '-'
            | }}
</template>

<script setup>
import { ref } from 'vue'
import { CCalendar } from '@coreui/vue-pro'

const calendarDate = ref(new Date(2025, 0, 1))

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
})
<\/script>`

</script>
