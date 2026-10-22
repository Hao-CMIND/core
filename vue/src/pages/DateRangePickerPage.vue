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
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
import CDateRangePicker from '@/coreui/components/CDateRangePicker.vue'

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

// ---- API ----
const apiItems = [
  {
    name: 'CDateRangePicker',
    note: '根元素為 CFormControlWrapper（inheritAttrs: false），未宣告為 props 的屬性（含 class、style）不會落在任何元素上，只有 aria-describedby 會被讀取並傳給說明文字／回饋訊息；其餘請使用 props。輸入框的 id、name 由 props 的 id、name 決定。',
    props: [
      { name: 'ariaNavNextMonthLabel', type: 'string', default: "'Next month'", desc: '日曆「下個月」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavNextYearLabel', type: 'string', default: "'Next year'", desc: '日曆「下一年」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavPrevMonthLabel', type: 'string', default: "'Previous month'", desc: '日曆「上個月」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'ariaNavPrevYearLabel', type: 'string', default: "'Previous year'", desc: '日曆「上一年」導覽按鈕的 aria-label，傳給 CCalendar。' },
      { name: 'calendars', type: 'number', default: '2', desc: '並排顯示的日曆數量；視窗寬度小於 768px 時固定只顯示 1 個。' },
      { name: 'calendarDate', type: 'Date | string', desc: '日曆初始顯示的日期（月份）；僅在元件建立時讀取，之後由選取或 startDate／endDate 變化帶動。' },
      { name: 'cancelButton', type: 'boolean | string', default: "'Cancel'", desc: '頁尾取消按鈕的文字；傳 false 不顯示。取消會把開始／結束日期還原成開啟時的值並關閉，不會觸發事件。僅在顯示頁尾（footer 或 timepicker）時有效。' },
      { name: 'cancelButtonColor', type: 'string', default: "'primary'", desc: '取消按鈕的顏色（CButton 的 color 值，如 primary、secondary、danger…）。' },
      { name: 'cancelButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '取消按鈕尺寸。' },
      { name: 'cancelButtonVariant', type: "'ghost' | 'outline'", default: "'ghost'", desc: '取消按鈕的樣式變體。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '有選取日期時，是否顯示清除按鈕；點擊會清空開始與結束日期並觸發 start-date-change、end-date-change（皆為 null）。' },
      { name: 'closeOnSelect', type: 'boolean', default: 'true', desc: '完成選取後是否自動關閉下拉面板；顯示頁尾或啟用 timepicker 時不會自動關閉。' },
      { name: 'confirmButton', type: 'boolean | string', default: "'OK'", desc: '頁尾確認按鈕的文字；傳 false 不顯示。確認只會關閉面板。僅在顯示頁尾（footer 或 timepicker）時有效。' },
      { name: 'confirmButtonColor', type: 'string', default: "'primary'", desc: '確認按鈕的顏色（CButton 的 color 值）。' },
      { name: 'confirmButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '確認按鈕尺寸。' },
      { name: 'confirmButtonVariant', type: "'ghost' | 'outline'", desc: '確認按鈕的樣式變體；未設定時為實心按鈕。' },
      { name: 'container', type: "'dropdown' | 'inline' | string | HTMLElement | (() => HTMLElement)", default: "'dropdown'", desc: '面板顯示方式：dropdown 為彈出式、inline 為直接內嵌顯示日曆（不渲染輸入框）；傳入選擇器字串、元素或函式則把面板 teleport 到該容器。' },
      { name: 'dayFormat', type: "'numeric' | '2-digit' | ((date: Date) => string | number)", default: "'numeric'", desc: '日期格子的顯示格式；傳函式時以其回傳值作為格子內容。' },
      { name: 'monthFormat', type: "'long' | 'narrow' | 'short' | 'numeric' | '2-digit'", default: "'short'", desc: '日曆標題與月份檢視的月份顯示格式。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用元件：輸入框停用、無法開啟面板。' },
      { name: 'disabledDates', type: 'Date | Array<Date | [Date, Date] | ((date: Date) => boolean)> | ((date: Date) => boolean)', desc: '停用的日期：單一日期、陣列（元素可為日期、[起, 迄] 區間或判斷函式），或直接傳判斷函式（回傳 true 為停用）；同時作用於日曆選取與輸入框輸入。' },
      { name: 'endDate', type: 'Date | string', desc: '結束日期。可搭配 v-model:end-date；變更時會同步內部值並把日曆移到該日期。selectionType 非 day 時為字串格式（如 2022W33、2022-08、2022Q3、2022）。' },
      { name: 'feedback', type: 'string', desc: '一般回饋訊息文字（CFormControlWrapper）。' },
      { name: 'feedbackInvalid', type: 'string', desc: '驗證失敗時顯示的回饋文字。' },
      { name: 'feedbackValid', type: 'string', desc: '驗證通過時顯示的回饋文字。' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: '每週起始日，0 為週日、1 為週一，依此類推。' },
      { name: 'format', type: 'string', desc: '傳入任何字串時，輸入框會變為唯讀（不可手動輸入）；程式碼中不會用它格式化日期顯示，顯示格式請用 locale 或 inputDateFormat。' },
      { name: 'footer', type: 'boolean', default: 'false', desc: '是否顯示頁尾（今天、取消、確認按鈕）；啟用 timepicker 時一律顯示。' },
      { name: 'hours', type: 'number[] | ((hour: number) => boolean)', desc: '時間選擇器可選的小時：陣列為指定清單，函式回傳 true 的小時才可選；僅在 timepicker 時有效。' },
      { name: 'id', type: 'string | string[]', desc: '輸入框 id。字串時開始／結束輸入框分別為 `${id}-start-date`、`${id}-end-date`（range 為 false 時為 `${id}-date`），label 的 for 對應此 id；傳 [開始, 結束] 陣列則分別指定。未設定 name 且 id 為字串時，也會以相同規則產生 name。' },
      { name: 'indicator', type: 'boolean', default: 'true', desc: '是否顯示輸入框右側的開關圖示（點擊或按 Enter 切換面板）。' },
      { name: 'inputDateFormat', type: '(date: Date) => string', desc: '自訂輸入框內日期的顯示格式，傳入的日期無效時顯示空字串。' },
      { name: 'inputDateParse', type: '(value: string) => Date | string | null', desc: '自訂輸入框文字轉日期的解析函式；未設定時依 locale 與 selectionType 解析。' },
      { name: 'inputOnChangeDelay', type: 'number', default: '750', desc: '在輸入框打字後，延遲多少毫秒才解析並更新日期（debounce）；僅在元件建立時讀取。離開輸入框（change）時會立即解析。' },
      { name: 'inputReadOnly', type: 'boolean', default: 'false', desc: '輸入框設為唯讀，只能用面板選取。' },
      { name: 'invalid', type: 'boolean', desc: '強制顯示為驗證失敗狀態（is-invalid）；未設定且與 valid 皆未指定時為無狀態。' },
      { name: 'label', type: 'string', desc: '輸入框上方的標籤文字，label 的 for 對應 id。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '日期與時間顯示、輸入解析所用的語系（如 en-US、zh-TW）。' },
      { name: 'maxDate', type: 'Date | string', desc: '最大可選日期，之後的日期停用。' },
      { name: 'minDate', type: 'Date | string', desc: '最小可選日期，之前的日期停用。' },
      { name: 'minutes', type: 'number[] | boolean | ((minute: number) => boolean)', default: 'true', desc: '時間選擇器的分鐘：false 不顯示分鐘（同時不顯示秒）；陣列或函式限制可選分鐘。也影響輸入框顯示的時間格式。' },
      { name: 'name', type: 'string | string[]', desc: '輸入框 name；字串時規則同 id（開始／結束加後綴），傳 [開始, 結束] 陣列則分別指定。' },
      { name: 'navigation', type: 'boolean', default: 'true', desc: '是否顯示日曆的上一月／下一月導覽。' },
      { name: 'navYearFirst', type: 'boolean', default: 'false', desc: '日曆標題是否把年份放在月份前面。' },
      { name: 'placeholder', type: 'string | [string, string]', default: "['Start date', 'End date']", desc: '輸入框佔位文字；陣列依序為開始、結束輸入框，字串則兩者共用。' },
      { name: 'previewDateOnHover', type: 'boolean', default: 'true', desc: '滑鼠移過日曆日期時，是否在對應輸入框預覽該日期。' },
      { name: 'range', type: 'boolean', default: 'true', desc: '是否為區間選取；false 時只顯示單一輸入框並只選一個日期。' },
      { name: 'ranges', type: 'Record<string, [Date | string, Date | string]>', desc: '預設區間快捷按鈕，key 為按鈕文字、值為 [開始, 結束]；點擊會直接設定開始與結束日期（不會觸發事件）。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '輸入框加上 required 屬性。' },
      { name: 'seconds', type: 'number[] | boolean | ((second: number) => boolean)', default: 'true', desc: '時間選擇器的秒數：false 不顯示秒；陣列或函式限制可選秒數。minutes 為 false 時也不顯示秒。也影響輸入框顯示的時間格式。' },
      { name: 'selectEndDate', type: 'boolean', default: 'false', desc: '傳給 CCalendar 的初始「正在選取結束日期」狀態；實際選取過程中由元件內部狀態接管（點擊輸入框或選取日期會改變）。' },
      { name: 'selectAdjacementDays', type: 'boolean', default: 'false', desc: '是否允許選取非當月（相鄰月份）的日期；需搭配 showAdjacementDays。' },
      { name: 'selectionType', type: "'day' | 'week' | 'month' | 'quarter' | 'year'", default: "'day'", desc: '選取單位。非 day 時 startDate／endDate 與事件的值為字串（週 2022W33、月 2022-08、季 2022Q3、年 2022）。' },
      { name: 'showAdjacementDays', type: 'boolean', default: 'true', desc: '是否顯示非當月（相鄰月份）的日期。' },
      { name: 'showWeekNumber', type: 'boolean', default: 'false', desc: '是否在日曆左側顯示週數欄。' },
      { name: 'separator', type: 'boolean', default: 'true', desc: '區間模式下，兩個輸入框之間是否顯示分隔線。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '元件尺寸。' },
      { name: 'startDate', type: 'Date | string', desc: '開始日期。可搭配 v-model:start-date；變更時會同步內部值並把日曆移到該日期。selectionType 非 day 時為字串格式。' },
      { name: 'teleport', type: 'boolean', default: 'false', desc: '是否把下拉面板 teleport 到 body；設定 container 為選擇器／元素／函式時也會 teleport。' },
      { name: 'text', type: 'string', desc: '輸入框下方的說明文字。' },
      { name: 'timepicker', type: 'boolean', default: 'false', desc: '是否在日曆下方加入時間選擇器（select 樣式）並顯示頁尾；輸入框顯示的日期會含時間。' },
      { name: 'todayButton', type: 'boolean | string', default: "'Today'", desc: '頁尾「今天」按鈕的文字；傳 false 不顯示。點擊會把開始（range 時含結束）日期設為現在時間並移動日曆，不會觸發事件。' },
      { name: 'todayButtonColor', type: 'string', default: "'primary'", desc: '今天按鈕的顏色（CButton 的 color 值）。' },
      { name: 'todayButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '今天按鈕尺寸。' },
      { name: 'todayButtonVariant', type: "'ghost' | 'outline'", desc: '今天按鈕的樣式變體；未設定時為實心按鈕。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息以 tooltip 樣式顯示。' },
      { name: 'valid', type: 'boolean', desc: '強制顯示為驗證通過狀態（is-valid）。元件所在 form 帶有 was-validated 時，會依是否已選日期自動更新驗證狀態。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '下拉面板的初始顯示狀態；僅在元件建立時讀取，之後變更此 prop 不會開關面板。' },
      { name: 'weekdayFormat', type: "number | 'long' | 'narrow' | 'short' | ((date: Date) => string)", default: '2', desc: '星期標題格式：數字為取前幾個字元、字串為 Intl weekday 格式、函式則以回傳值顯示。' },
      { name: 'weekNumbersLabel', type: 'string', desc: '週數欄標題文字。' },
      { name: 'yearFormat', type: "'numeric' | '2-digit'", default: "'numeric'", desc: '年份檢視與標題的年份顯示格式。' }
    ],
    models: [
      { name: 'v-model:start-date', prop: 'startDate', event: 'update:start-date', desc: '開始日期；選取、輸入、清除時更新（可為 null）。' },
      { name: 'v-model:end-date', prop: 'endDate', event: 'update:end-date', desc: '結束日期；選取、輸入、清除時更新（可為 null）。' }
    ],
    events: [
      { name: 'start-date-change', args: '(date: Date | string | null, formatted?: string)', desc: '開始日期改變時觸發；formatted 為依 locale／inputDateFormat 格式化後的字串，清除（cleaner）時只傳 null。' },
      { name: 'end-date-change', args: '(date: Date | string | null, formatted?: string)', desc: '結束日期改變時觸發；formatted 同 start-date-change，清除時只傳 null。' },
      { name: 'show', desc: '下拉面板開啟時觸發。' },
      { name: 'hide', desc: '下拉面板關閉時觸發。' }
    ],
    slots: [
      { name: 'navPrevDoubleIcon', desc: '日曆「上一年」導覽按鈕的圖示。' },
      { name: 'navPrevIcon', desc: '日曆「上個月」導覽按鈕的圖示。' },
      { name: 'navNextIcon', desc: '日曆「下個月」導覽按鈕的圖示。' },
      { name: 'navNextDoubleIcon', desc: '日曆「下一年」導覽按鈕的圖示。' },
      { name: 'dayCell', desc: '自訂日期格子內容；slot props：{ date, isDisabled, isInCurrentMonth, isInRange, isSelected, isToday }。' },
      { name: 'monthCell', desc: '自訂月份檢視的格子內容；slot props：{ date, isDisabled, isInRange, isSelected }。' },
      { name: 'quarterCell', desc: '自訂季度檢視的格子內容；slot props：{ date, isDisabled, isInRange, isSelected }。' },
      { name: 'yearCell', desc: '自訂年份檢視的格子內容；slot props：{ date, isDisabled, isInRange, isSelected }。' }
    ]
  }
]

</script>
