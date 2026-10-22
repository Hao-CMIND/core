<template>
  <h2 id="example">Example</h2>
  <h3 id="days">Days</h3>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CDatePicker label="Date" locale="en-US" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CDatePicker date="2022/2/16" label="Date" locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h4 id="vmodel">vModel</h4>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="row mb-3">
      <div class="col-lg-6">
        <CDatePicker v-model:date="vDate" label="Date" locale="en-US" />
      </div>
    </div>
    <div>{{ vDate && vDate.toLocaleDateString([], options) }}</div>
  </TestDocCard>
  <h4 id="with-timepicker">With timepicker</h4>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CDatePicker locale="en-US" timepicker />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CDatePicker date="2023/03/15 02:22:13 PM" locale="en-US" timepicker />
      </div>
    </div>
  </TestDocCard>
  <h4 id="with-footer">With footer</h4>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CDatePicker footer locale="en-US" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CDatePicker date="2022/2/16" footer locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="weeks">Weeks</h3>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CDatePicker label="Week Picker" locale="en-US" selection-type="week" show-week-number />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CDatePicker
          date="2025W07"
          label="Week Picker"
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
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CDatePicker label="Month Picker" locale="en-US" selection-type="month" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CDatePicker date="2022-08" label="Month Picker" locale="en-US" selection-type="month" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="quarters">Quarters</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CDatePicker label="Quarter Picker" locale="en-US" selection-type="quarter" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CDatePicker date="2025Q1" label="Quarter Picker" locale="en-US" selection-type="quarter" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="years">Years</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CDatePicker label="Year Picker" locale="en-US" selection-type="year" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CDatePicker date="2022" label="Year Picker" locale="en-US" selection-type="year" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div class="row mb-4">
      <div class="col-lg-6">
        <CDatePicker locale="en-US" size="lg" />
      </div>
    </div>
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker locale="en-US" size="sm" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker disabled locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker input-read-only locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="preview-date-on-hover">Preview date on hover</h2>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <CDatePicker label="With preview (default)" locale="en-US" />
      </div>
      <div class="col-sm-6">
        <CDatePicker label="Without preview" locale="en-US" :preview-date-on-hover="false" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled-dates">Disabled dates</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker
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
        <CDatePicker :disabled-dates="disableWeekends" locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="non-english-locale">Non-english locale</h2>
  <h3 id="auto">Auto</h3>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker />
      </div>
    </div>
  </TestDocCard>
  <h3 id="chinese">Chinese</h3>
  <TestDocCard :code="example16Code" :pug-code="example16PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker placeholder="入住日期" locale="zh-CN" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="japanese">Japanese</h3>
  <TestDocCard :code="example17Code" :pug-code="example17PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker placeholder="日付を選択" locale="ja" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="korean">Korean</h3>
  <TestDocCard :code="example18Code" :pug-code="example18PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker placeholder="날짜 선택" locale="ko" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="right-to-left-support">Right to left support</h2>
  <h3 id="hebrew">Hebrew</h3>
  <TestDocCard :code="example19Code" :pug-code="example19PugCode">
    <div class="row" dir="rtl">
      <div class="col-lg-4">
        <CDatePicker placeholder="בחר תאריך" locale="he-IL" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="persian">Persian</h3>
  <TestDocCard :code="example20Code" :pug-code="example20PugCode">
    <div class="row" dir="rtl">
      <div class="col-lg-4">
        <CDatePicker placeholder="تاریخ شروع" locale="fa-IR" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="custom-container">Custom container</h2>
  <TestDocCard :code="example21Code" :pug-code="example21PugCode">
    <div ref="containerRef">
      <CDatePicker :container="containerRef" locale="en-US" />
    </div>
  </TestDocCard>
  <h2 id="custom-formats">Custom formats</h2>
  <TestDocCard :code="example22Code" :pug-code="example22PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CDatePicker
          date="2022/08/17"
          label="Date picker"
          locale="en-US"
          :input-date-parse="(date) => parse(date, 'MMMM dd, yyyy', new Date())"
          :input-date-format="(date) => format(new Date(date), 'MMMM dd, yyyy')"
        />
      </div>
      <div class="col-lg-4">
        <CDatePicker
          date="2022/08/17"
          label="Selector de fechas"
          locale="es-ES"
          placeholder="Seleccionar fecha"
          :input-date-parse="(date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es })"
          :input-date-format="(date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })"
        />
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-formats-with-timepicker">With timepicker</h3>
  <TestDocCard :code="example23Code" :pug-code="example23PugCode">
    <div class="row">
      <div class="col-lg-5">
        <CDatePicker
          date="2022/08/03 02:34:17 AM"
          label="Date picker"
          locale="en-US"
          timepicker
          :input-date-parse="(date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date())"
          :input-date-format="(date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')"
        />
      </div>
      <div class="col-lg-5">
        <CDatePicker
          date="2022/08/03 02:34:17 AM"
          label="Selector de fechas"
          locale="es-ES"
          placeholder="Seleccionar fecha"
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
        <CDatePicker
          date="2022W10"
          label="Date picker"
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
        <CDatePicker
          date="2022W10"
          label="Selector de fechas"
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
        <CDatePicker
          date="2022-08"
          label="Date range"
          locale="en-US"
          :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date())"
          :input-date-format="(date) => format(new Date(date), 'MMM yyyy')"
          selection-type="month"
        />
      </div>
      <div class="col-lg-6">
        <CDatePicker
          date="2022-08"
          label="Selector de fechas"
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
        <CDatePicker
          date="2022"
          label="Date range"
          locale="en-US"
          :input-date-parse="(date) => parse(date, 'yy', new Date())"
          :input-date-format="(date) => format(new Date(date), 'yy')"
          selection-type="year"
        />
      </div>
      <div class="col-lg-6">
        <CDatePicker
          date="2022"
          label="Selector de fechas"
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
import CDatePicker from '@/coreui/components/CDatePicker.vue'

// example 2
const vDate = ref(new Date(2022, 2, 1))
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

// example 21
const containerRef = ref(null)

// ---- example code: generated verbatim from doc/date-picker.md; do not edit by hand ----
const example1Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CDatePicker label="Date" locale="en-US" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CDatePicker date="2022/2/16" label="Date" locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CDatePicker(label="Date" locale="en-US")
    div.col-sm-6.col-lg-5
      CDatePicker(date="2022/2/16" label="Date" locale="en-US")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <div class="row mb-3">
    <div class="col-lg-6">
      <CDatePicker v-model:date="vDate" label="Date" locale="en-US" />
    </div>
  </div>
  <div>{{ vDate && vDate.toLocaleDateString([], options) }}</div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
import { ref } from 'vue'
const vDate = ref(new Date(2022, 2, 1))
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
      CDatePicker(v-model:date="vDate" label="Date" locale="en-US")
  div {{ vDate && vDate.toLocaleDateString([], options) }}
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
import { ref } from 'vue'
const vDate = ref(new Date(2022, 2, 1))
const options = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
}
<\/script>`

const example3Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CDatePicker locale="en-US" timepicker />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CDatePicker date="2023/03/15 02:22:13 PM" locale="en-US" timepicker />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CDatePicker(locale="en-US" timepicker)
    div.col-sm-6.col-lg-5
      CDatePicker(date="2023/03/15 02:22:13 PM" locale="en-US" timepicker)
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CDatePicker footer locale="en-US" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CDatePicker date="2022/2/16" footer locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CDatePicker(footer locale="en-US")
    div.col-sm-6.col-lg-5
      CDatePicker(date="2022/2/16" footer locale="en-US")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CDatePicker label="Week Picker" locale="en-US" selection-type="week" show-week-number />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CDatePicker
        date="2025W07"
        label="Week Picker"
        locale="en-US"
        selection-type="week"
        show-week-number
      />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CDatePicker(label="Week Picker" locale="en-US" selection-type="week" show-week-number)
    div.col-sm-6.col-lg-5
      CDatePicker(
        date="2025W07"
        label="Week Picker"
        locale="en-US"
        selection-type="week"
        show-week-number
      )
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CDatePicker label="Month Picker" locale="en-US" selection-type="month" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CDatePicker date="2022-08" label="Month Picker" locale="en-US" selection-type="month" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example6PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CDatePicker(label="Month Picker" locale="en-US" selection-type="month")
    div.col-sm-6.col-lg-5
      CDatePicker(date="2022-08" label="Month Picker" locale="en-US" selection-type="month")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example7Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CDatePicker label="Quarter Picker" locale="en-US" selection-type="quarter" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CDatePicker date="2025Q1" label="Quarter Picker" locale="en-US" selection-type="quarter" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example7PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CDatePicker(label="Quarter Picker" locale="en-US" selection-type="quarter")
    div.col-sm-6.col-lg-5
      CDatePicker(date="2025Q1" label="Quarter Picker" locale="en-US" selection-type="quarter")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CDatePicker label="Year Picker" locale="en-US" selection-type="year" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CDatePicker date="2022" label="Year Picker" locale="en-US" selection-type="year" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example8PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CDatePicker(label="Year Picker" locale="en-US" selection-type="year")
    div.col-sm-6.col-lg-5
      CDatePicker(date="2022" label="Year Picker" locale="en-US" selection-type="year")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example9Code = `<template>
  <div class="row mb-4">
    <div class="col-lg-6">
      <CDatePicker locale="en-US" size="lg" />
    </div>
  </div>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker locale="en-US" size="sm" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example9PugCode = `<template lang="pug">
  div.row.mb-4
    div.col-lg-6
      CDatePicker(locale="en-US" size="lg")
  div.row
    div.col-lg-4
      CDatePicker(locale="en-US" size="sm")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example10Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker disabled locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example10PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CDatePicker(disabled locale="en-US")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example11Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker input-read-only locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example11PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CDatePicker(input-read-only locale="en-US")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example12Code = `<template>
  <div class="row">
    <div class="col-sm-6 mb-3 mb-sm-0">
      <CDatePicker label="With preview (default)" locale="en-US" />
    </div>
    <div class="col-sm-6">
      <CDatePicker label="Without preview" locale="en-US" :preview-date-on-hover="false" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example12PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.mb-3.mb-sm-0
      CDatePicker(label="With preview (default)" locale="en-US")
    div.col-sm-6
      CDatePicker(label="Without preview" locale="en-US" :preview-date-on-hover="false")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example13Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker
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
import { CDatePicker } from '@coreui/vue-pro'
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
    div.col-lg-4
      CDatePicker(
        :calendar-date="calendarDate"
        :disabled-dates="disabledDates"
        locale="en-US"
        :max-date="maxDate"
        :min-date="minDate"
      )
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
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
      <CDatePicker :disabled-dates="disableWeekends" locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)
}
<\/script>`

const example14PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDatePicker(:disabled-dates="disableWeekends" locale="en-US")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
const disableWeekends = (date) => {
  const day = date.getDay()
  return day === 0 || day === 6 // Disable Sundays (0) and Saturdays (6)
}
<\/script>`

const example15Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example15PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CDatePicker
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example16Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker placeholder="入住日期" locale="zh-CN" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example16PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CDatePicker(placeholder="入住日期" locale="zh-CN")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example17Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker placeholder="日付を選択" locale="ja" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example17PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CDatePicker(placeholder="日付を選択" locale="ja")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example18Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker placeholder="날짜 선택" locale="ko" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example18PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CDatePicker(placeholder="날짜 선택" locale="ko")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example19Code = `<template>
  <div class="row" dir="rtl">
    <div class="col-lg-4">
      <CDatePicker placeholder="בחר תאריך" locale="he-IL" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example19PugCode = `<template lang="pug">
  div.row(dir="rtl")
    div.col-lg-4
      CDatePicker(placeholder="בחר תאריך" locale="he-IL")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example20Code = `<template>
  <div class="row" dir="rtl">
    <div class="col-lg-4">
      <CDatePicker placeholder="تاریخ شروع" locale="fa-IR" />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example20PugCode = `<template lang="pug">
  div.row(dir="rtl")
    div.col-lg-4
      CDatePicker(placeholder="تاریخ شروع" locale="fa-IR")
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
<\/script>`

const example21Code = `<template>
  <div ref="containerRef">
    <CDatePicker :container="containerRef" locale="en-US" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { CDatePicker } from '@coreui/vue-pro'

const containerRef = ref(null)
<\/script>`

const example21PugCode = `<template lang="pug">
  div(ref="containerRef")
    CDatePicker(:container="containerRef" locale="en-US")
</template>

<script setup>
import { ref } from 'vue'
import { CDatePicker } from '@coreui/vue-pro'

const containerRef = ref(null)
<\/script>`

const example22Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CDatePicker
        date="2022/08/17"
        label="Date picker"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'MMMM dd, yyyy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMMM dd, yyyy')"
      />
    </div>
    <div class="col-lg-4">
      <CDatePicker
        date="2022/08/17"
        label="Selector de fechas"
        locale="es-ES"
        placeholder="Seleccionar fecha"
        :input-date-parse="(date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })"
      />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example22PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CDatePicker(
        date="2022/08/17"
        label="Date picker"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'MMMM dd, yyyy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMMM dd, yyyy')"
      )
    div.col-lg-4
      CDatePicker(
        date="2022/08/17"
        label="Selector de fechas"
        locale="es-ES"
        placeholder="Seleccionar fecha"
        :input-date-parse="(date) => parse(date, 'yyyy MMMM dd', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'yyyy MMMM dd', { locale: es })"
      )
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example23Code = `<template>
  <div class="row">
    <div class="col-lg-5">
      <CDatePicker
        date="2022/08/03 02:34:17 AM"
        label="Date picker"
        locale="en-US"
        timepicker
        :input-date-parse="(date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')"
      />
    </div>
    <div class="col-lg-5">
      <CDatePicker
        date="2022/08/03 02:34:17 AM"
        label="Selector de fechas"
        locale="es-ES"
        placeholder="Seleccionar fecha"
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
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example23PugCode = `<template lang="pug">
  div.row
    div.col-lg-5
      CDatePicker(
        date="2022/08/03 02:34:17 AM"
        label="Date picker"
        locale="en-US"
        timepicker
        :input-date-parse="(date) => parse(date, 'MMM dd, yyyy h:mm:ss a', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMM dd, yyyy h:mm:ss a')"
      )
    div.col-lg-5
      CDatePicker(
        date="2022/08/03 02:34:17 AM"
        label="Selector de fechas"
        locale="es-ES"
        placeholder="Seleccionar fecha"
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
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example24Code = `<template>
  <div class="row">
    <div class="col-lg-6">
      <CDatePicker
        date="2022W10"
        label="Date picker"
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
      <CDatePicker
        date="2022W10"
        label="Selector de fechas"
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
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example24PugCode = `<template lang="pug">
  div.row
    div.col-lg-6
      CDatePicker(
        date="2022W10"
        label="Date picker"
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
      CDatePicker(
        date="2022W10"
        label="Selector de fechas"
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
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example25Code = `<template>
  <div class="row">
    <div class="col-lg-6">
      <CDatePicker
        date="2022-08"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMM yyyy')"
        selection-type="month"
      />
    </div>
    <div class="col-lg-6">
      <CDatePicker
        date="2022-08"
        label="Selector de fechas"
        locale="es-ES"
        :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'MMM yyyy', { locale: es })"
        selection-type="month"
      />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example25PugCode = `<template lang="pug">
  div.row
    div.col-lg-6
      CDatePicker(
        date="2022-08"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'MMM yyyy')"
        selection-type="month"
      )
    div.col-lg-6
      CDatePicker(
        date="2022-08"
        label="Selector de fechas"
        locale="es-ES"
        :input-date-parse="(date) => parse(date, 'MMM yyyy', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'MMM yyyy', { locale: es })"
        selection-type="month"
      )
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example26Code = `<template>
  <div class="row">
    <div class="col-lg-6">
      <CDatePicker
        date="2022"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'yy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'yy')"
        selection-type="year"
      />
    </div>
    <div class="col-lg-6">
      <CDatePicker
        date="2022"
        label="Selector de fechas"
        locale="es-ES"
        :input-date-parse="(date) => parse(date, 'yy', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'yy', { locale: es })"
        selection-type="year"
      />
    </div>
  </div>
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

const example26PugCode = `<template lang="pug">
  div.row
    div.col-lg-6
      CDatePicker(
        date="2022"
        label="Date range"
        locale="en-US"
        :input-date-parse="(date) => parse(date, 'yy', new Date())"
        :input-date-format="(date) => format(new Date(date), 'yy')"
        selection-type="year"
      )
    div.col-lg-6
      CDatePicker(
        date="2022"
        label="Selector de fechas"
        locale="es-ES"
        :input-date-parse="(date) => parse(date, 'yy', new Date(), { locale: es })"
        :input-date-format="(date) => format(new Date(date), 'yy', { locale: es })"
        selection-type="year"
      )
</template>

<script setup>
import { CDatePicker } from '@coreui/vue-pro'
import { format, parse } from 'date-fns'
import { es } from 'date-fns/locale'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CDatePicker',
    note: 'CDatePicker 內部以單日模式（range: false、calendars: 1）渲染 CDateRangePicker，再由它組合 CPicker（下拉容器）、CCalendar（月曆）與 CTimePicker。宣告的 props 會整批轉傳；標示「透傳」的 props／事件並未在 CDatePicker 宣告，而是經由屬性（attrs）自動落到內部 CDateRangePicker 後生效。class、style 等一般 HTML 屬性不會套用到任何元素。',
    props: [
      { name: 'ariaNavNextMonthLabel', type: 'string', default: "'Next month'", desc: '月曆「下個月」按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavNextYearLabel', type: 'string', default: "'Next year'", desc: '月曆「下一年」雙箭頭按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavPrevMonthLabel', type: 'string', default: "'Previous month'", desc: '月曆「上個月」按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'ariaNavPrevYearLabel', type: 'string', default: "'Previous year'", desc: '月曆「上一年」雙箭頭按鈕的 aria-label（轉傳給 CCalendar）。' },
      { name: 'calendarDate', type: 'Date | string', desc: '月曆初始顯示的月份／年份；未指定時使用 date，再未指定則為今天。之後單獨變更此 prop 不會移動月曆（date 改變時月曆會跳到該日期）。' },
      { name: 'cancelButton', type: 'boolean | string', default: "'Cancel'", desc: '頁尾「取消」按鈕：傳字串作為按鈕文字、false 隱藏；點擊後還原為開啟時的日期並關閉。頁尾僅在 footer 或 timepicker 為 true 時顯示。' },
      { name: 'cancelButtonColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", default: "'primary'", desc: '「取消」按鈕的顏色。' },
      { name: 'cancelButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '「取消」按鈕的尺寸。' },
      { name: 'cancelButtonVariant', type: "'ghost' | 'outline'", default: "'ghost'", desc: '「取消」按鈕的樣式變體。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '已選取日期時，在輸入框右側顯示清除按鈕；點擊後清空日期並傳出 null。' },
      { name: 'closeOnSelect', type: 'boolean', default: 'true', desc: '（透傳）選取日期後是否自動關閉下拉；啟用 footer 或 timepicker 時不會自動關閉。' },
      { name: 'confirmButton', type: 'boolean | string', default: "'OK'", desc: '頁尾「確認」按鈕：傳字串作為按鈕文字、false 隱藏；點擊後關閉下拉。頁尾僅在 footer 或 timepicker 為 true 時顯示。' },
      { name: 'confirmButtonColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", default: "'primary'", desc: '「確認」按鈕的顏色。' },
      { name: 'confirmButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '「確認」按鈕的尺寸。' },
      { name: 'confirmButtonVariant', type: "'ghost' | 'outline'", desc: '「確認」按鈕的樣式變體；未指定時為實心按鈕。' },
      { name: 'container', type: "'dropdown' | 'inline' | string | Element | (() => Element)", default: "'dropdown'", desc: '月曆的呈現方式：\'dropdown\' 以下拉面板（Popper 定位）呈現；\'inline\' 只顯示月曆本體並內嵌在頁面（不顯示輸入框與頁尾）；其他值作為 teleport 目標容器，並啟用 teleport。' },
      { name: 'date', type: 'Date | string', desc: '目前選取的日期（v-model:date）。字串依 selectionType 解析，例如 day 為語系日期字串、week 為 \'2024W15\'、month 為 \'2024-02\'、quarter 為 \'2024Q1\'、year 為 \'2024\'。' },
      { name: 'dayFormat', type: "'numeric' | '2-digit' | ((date: Date) => string | number)", default: "'numeric'", desc: '日期儲存格的顯示格式；傳入函式時以回傳值作為儲存格內容（轉傳給 CCalendar）。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用輸入框與下拉切換。' },
      { name: 'disabledDates', type: 'Date | Array<Date | [Date, Date] | ((date: Date) => boolean)> | ((date: Date) => boolean)', desc: '停用的日期：單一日期、日期區間 [起, 迄]、判斷函式，或由上述項目組成的陣列；被停用的日期無法點選，手動輸入到停用日期也會被忽略。' },
      { name: 'feedback', type: 'string', desc: '（透傳）驗證回饋文字，不分有效／無效狀態皆顯示。' },
      { name: 'feedbackInvalid', type: 'string', desc: '（透傳）無效狀態（invalid）下顯示的回饋文字。' },
      { name: 'feedbackValid', type: 'string', desc: '（透傳）有效狀態（valid）下顯示的回饋文字。' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: '每週起始日，0 為週日、1 為週一，依此類推。' },
      { name: 'footer', type: 'boolean', default: 'false', desc: '顯示頁尾（今天／取消／確認按鈕）；開啟後選取日期不會自動關閉下拉。' },
      { name: 'format', type: 'string', desc: '傳入字串時，輸入框會變成唯讀；程式內並未用它格式化日期，輸入框顯示格式請改用 inputDateFormat。' },
      { name: 'hours', type: 'number[] | ((hour: number) => boolean)', desc: 'timepicker 可選的小時：傳陣列限定可選值；傳函式則對候選小時（12 小時制為 1–12、否則 0–23）過濾，回傳 true 者保留。' },
      { name: 'id', type: 'string', desc: '用於標籤與輸入框：輸入框 id 為「{id}-start-date」，未指定 name 時 name 為「{id}-date」。標籤的 for 屬性仍指向未加後綴的 id。' },
      { name: 'indicator', type: 'boolean', default: 'true', desc: '在輸入框右側顯示月曆圖示按鈕，點擊或按 Enter 可切換下拉。' },
      { name: 'inputDateFormat', type: '(date: Date) => string', desc: '自訂輸入框的日期顯示格式，以及 date-change 第二個參數的格式字串；selectionType 非 day 時，傳入的 date 是由字串解析得到的 Date。' },
      { name: 'inputDateParse', type: '(value: string) => Date | null', desc: '自訂解析使用者在輸入框輸入的字串；回傳有效 Date 才會視為日期。' },
      { name: 'inputOnChangeDelay', type: 'number', default: '750', desc: '輸入框打字後延遲多少毫秒才解析輸入內容（debounce）；只在元件建立時讀取。離開輸入框（change）時會立即解析。' },
      { name: 'inputReadOnly', type: 'boolean', default: 'false', desc: '輸入框唯讀，只能透過月曆選取。' },
      { name: 'invalid', type: 'boolean', desc: '（透傳）標示為無效狀態並顯示 feedbackInvalid；所在表單帶有 was-validated 類別時，會依是否已選取日期自動更新。' },
      { name: 'label', type: 'string', desc: '（透傳）顯示在輸入框上方的標籤文字。' },
      { name: 'locale', type: 'string', default: "'default'", desc: '月份、星期、輸入框日期顯示與解析使用的語系（BCP 47，例如 \'en-US\'、\'zh-TW\'）。' },
      { name: 'maxDate', type: 'Date | string', desc: '可選取的最大日期，超過者停用；手動輸入超出範圍的日期會被忽略。' },
      { name: 'minDate', type: 'Date | string', desc: '可選取的最小日期，早於者停用；手動輸入超出範圍的日期會被忽略。' },
      { name: 'minutes', type: 'boolean | number[] | ((minute: number) => boolean)', default: 'true', desc: 'timepicker 的分鐘：false 隱藏分鐘（同時隱藏秒）；陣列限定可選值；函式對 0–59 過濾，回傳 true 者保留。也會影響輸入框顯示的時間格式。' },
      { name: 'monthFormat', type: "'long' | 'narrow' | 'short' | 'numeric' | '2-digit'", default: "'short'", desc: '月份檢視中月份儲存格的顯示格式。' },
      { name: 'name', type: 'string', desc: '輸入框的 name 屬性（實際輸出為「{name}-start-date」）。' },
      { name: 'navigation', type: 'boolean', default: 'true', desc: '是否顯示月曆的上下月、上下年按鈕，並允許點擊標題切換月份／年份檢視。' },
      { name: 'navYearFirst', type: 'boolean', default: 'false', desc: '月曆標題列的年份顯示在月份之前。' },
      { name: 'placeholder', type: 'string', default: "'Select date'", desc: '輸入框的 placeholder。' },
      { name: 'previewDateOnHover', type: 'boolean', default: 'true', desc: '滑鼠移到月曆日期上時，在輸入框預覽該日期。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '（透傳）輸入框加上 required。' },
      { name: 'seconds', type: 'boolean | number[] | ((second: number) => boolean)', default: 'true', desc: 'timepicker 的秒：false 隱藏秒；陣列限定可選值；函式對 0–59 過濾，回傳 true 者保留。minutes 為 false 時一併隱藏。' },
      { name: 'selectAdjacementDays', type: 'boolean', default: 'false', desc: '是否允許點選上個月／下個月的相鄰日期（需搭配 showAdjacementDays）。' },
      { name: 'selectionType', type: "'day' | 'week' | 'month' | 'quarter' | 'year'", default: "'day'", desc: '選取單位；非 day 時 date 與事件傳出的值為字串（\'2024W15\'、\'2024-02\'、\'2024Q1\'、\'2024\'）。' },
      { name: 'showAdjacementDays', type: 'boolean', default: 'true', desc: '是否顯示上個月／下個月的相鄰日期。' },
      { name: 'showWeekNumber', type: 'boolean', default: 'false', desc: '月曆左側顯示週次欄。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '輸入框尺寸，套用 date-picker-sm／date-picker-lg。' },
      { name: 'teleport', type: 'boolean', default: 'false', desc: '將下拉面板傳送到 container 指定的容器（未指定時為 body）。' },
      { name: 'text', type: 'string', desc: '（透傳）顯示在輸入框下方的說明文字。' },
      { name: 'timepicker', type: 'boolean', default: 'false', desc: '在月曆下方加入時間選擇器，並自動顯示頁尾；選取時間會更新 date，輸入框同時顯示時間。' },
      { name: 'todayButton', type: 'boolean | string', default: "'Today'", desc: '（透傳）頁尾「今天」按鈕：傳字串作為按鈕文字、false 隱藏；點擊後選取目前時間（今天被停用時按鈕停用）。頁尾僅在 footer 或 timepicker 為 true 時顯示。' },
      { name: 'todayButtonColor', type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light' | 'link' | 'transparent' | 'primary-gradient' | 'secondary-gradient' | 'success-gradient' | 'danger-gradient' | 'warning-gradient' | 'info-gradient' | 'dark-gradient' | 'light-gradient'", default: "'primary'", desc: '（透傳）「今天」按鈕的顏色。' },
      { name: 'todayButtonSize', type: "'sm' | 'lg'", default: "'sm'", desc: '（透傳）「今天」按鈕的尺寸。' },
      { name: 'todayButtonVariant', type: "'ghost' | 'outline'", desc: '（透傳）「今天」按鈕的樣式變體；未指定時為實心按鈕。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '（透傳）回饋文字改以 tooltip 樣式顯示。' },
      { name: 'valid', type: 'boolean', desc: '（透傳）標示為有效狀態並顯示 feedbackValid；所在表單帶有 was-validated 類別時，會依是否已選取日期自動更新。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '（透傳）下拉面板初始是否展開；只在元件建立時讀取，之後變更不會開關面板。' },
      { name: 'weekdayFormat', type: "'long' | 'narrow' | 'short' | number | ((date: Date) => string)", default: '2', desc: '星期標題的格式：字串為 Intl 的 weekday 樣式；數字為取完整星期名稱的前 N 個字元；函式以回傳值作為內容。' },
      { name: 'weekNumbersLabel', type: 'string', desc: '週次欄標題儲存格的文字（需 showWeekNumber）。' },
      { name: 'yearFormat', type: "'numeric' | '2-digit'", default: "'numeric'", desc: '標題列與年份檢視中年份的顯示格式。' }
    ],
    models: [
      { name: 'v-model:date', prop: 'date', event: 'update:date', desc: '選取的日期。selectionType 為 day 時為 Date（有 timepicker 時含時間）；week／month／quarter／year 為 \'2024W15\'、\'2024-02\'、\'2024Q1\'、\'2024\' 格式的字串；清除時為 null。' }
    ],
    events: [
      { name: 'date-change', args: '(date: Date | string | null, formattedDate?: string)', desc: '日期改變時觸發（月曆選取、輸入框輸入、清除或時間選擇皆會）。date 的格式同 v-model:date；formattedDate 為輸入框使用的顯示字串（受 locale、inputDateFormat 影響），清除時為 undefined。' },
      { name: 'show', desc: '（透傳）下拉面板開啟時觸發。' },
      { name: 'hide', desc: '（透傳）下拉面板關閉時觸發。' }
    ],
    slots: [
      { name: 'dayCell', desc: '自訂日檢視的日期儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInCurrentMonth: boolean, isInRange: boolean, isSelected: boolean, isToday: boolean }。' },
      { name: 'monthCell', desc: '自訂月份檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'quarterCell', desc: '自訂季檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'yearCell', desc: '自訂年份檢視的儲存格內容。Slot props：{ date: Date, isDisabled: boolean, isInRange: boolean, isSelected: boolean }。' },
      { name: 'navPrevIcon', desc: '取代月曆「上個月」按鈕的圖示。' },
      { name: 'navNextIcon', desc: '取代月曆「下個月」按鈕的圖示。' },
      { name: 'navPrevDoubleIcon', desc: '取代月曆「上一年」雙箭頭按鈕的圖示。' },
      { name: 'navNextDoubleIcon', desc: '取代月曆「下一年」雙箭頭按鈕的圖示。' }
    ]
  }
]

</script>
