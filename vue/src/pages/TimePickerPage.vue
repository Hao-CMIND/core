<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CTimePicker label="Time" locale="en-US" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CTimePicker label="Time" locale="en-US" time="02:17:35 PM" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <div class="row mb-3">
      <div class="col-lg-6">
        <CTimePicker v-model:time="vTime" label="Time" locale="en-US" />
      </div>
    </div>
    <div>{{ vTime }}</div>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <div class="row">
      <div class="col-lg-4 mb-3">
        <CTimePicker locale="en-US" size="lg" />
      </div>
    </div>
    <div class="row">
      <div class="col-lg-3">
        <CTimePicker locale="en-US" size="sm" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker disabled locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker input-read-only locale="en-US" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="custom-formats">Custom formats</h2>
  <h3 id="disable-minutes-and-seconds">Disable minutes and seconds</h3>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
        <CTimePicker label="Only hours and minutes" locale="en-US" :seconds="false" />
      </div>
      <div class="col-sm-6 col-lg-5">
        <CTimePicker label="Only hours" locale="en-US" :minutes="false" :seconds="false" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="custom-hours-minutes-and-seconds">Custom hours, minutes and seconds</h3>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <div class="row">
      <div class="col-sm-6 col-lg-5">
        <CTimePicker
          locale="en-US"
          :hours="[1, 3, 5, 7]"
          :minutes="[0, 15, 30, 45]"
          :seconds="(s) => s < 20"
        />
      </div>
    </div>
  </TestDocCard>
  <h2 id="non-english-locale">Non-english locale</h2>
  <h3 id="auto">Auto</h3>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker />
      </div>
    </div>
  </TestDocCard>
  <h3 id="chinese">Chinese</h3>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker placeholder="入住日期" locale="zh-CN" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="japanese">Japanese</h3>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker placeholder="日付を選択" locale="ja" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="korean">Korean</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <div class="row">
      <div class="col-lg-4">
        <CTimePicker placeholder="날짜 선택" locale="ko" />
      </div>
    </div>
  </TestDocCard>
  <h2 id="right-to-left-support">Right to left support</h2>
  <h3 id="hebrew">Hebrew</h3>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <div class="row" dir="rtl">
      <div class="col-lg-4">
        <CTimePicker placeholder="בחר תאריך" locale="he-IL" />
      </div>
    </div>
  </TestDocCard>
  <h3 id="persian">Persian</h3>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <div class="row" dir="rtl">
      <div class="col-lg-4">
        <CTimePicker placeholder="تاریخ شروع" locale="fa-IR" />
      </div>
    </div>
  </TestDocCard>
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import { ref } from 'vue'
import CTimePicker from '@/coreui/components/CTimePicker.vue'

// example 2
const vTime = ref('02:17:35 PM')

// ---- example code: generated verbatim from doc/time-picker.md; do not edit by hand ----
const example1Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CTimePicker label="Time" locale="en-US" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CTimePicker label="Time" locale="en-US" time="02:17:35 PM" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CTimePicker(label="Time" locale="en-US")
    div.col-sm-6.col-lg-5
      CTimePicker(label="Time" locale="en-US" time="02:17:35 PM")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <div class="row mb-3">
    <div class="col-lg-6">
      <CTimePicker v-model:time="vTime" label="Time" locale="en-US" />
    </div>
  </div>
  <div>{{ vTime }}</div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
import { ref } from 'vue'
const vTime = ref('02:17:35 PM')
<\/script>`

const example2PugCode = `<template lang="pug">
  div.row.mb-3
    div.col-lg-6
      CTimePicker(v-model:time="vTime" label="Time" locale="en-US")
  div {{ vTime }}
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
import { ref } from 'vue'
const vTime = ref('02:17:35 PM')
<\/script>`

const example3Code = `<template>
  <div class="row">
    <div class="col-lg-4 mb-3">
      <CTimePicker locale="en-US" size="lg" />
    </div>
  </div>
  <div class="row">
    <div class="col-lg-3">
      <CTimePicker locale="en-US" size="sm" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  div.row
    div.col-lg-4.mb-3
      CTimePicker(locale="en-US" size="lg")
  div.row
    div.col-lg-3
      CTimePicker(locale="en-US" size="sm")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker disabled locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(disabled locale="en-US")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker input-read-only locale="en-US" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(input-read-only locale="en-US")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5 mb-3 mb-sm-0">
      <CTimePicker label="Only hours and minutes" locale="en-US" :seconds="false" />
    </div>
    <div class="col-sm-6 col-lg-5">
      <CTimePicker label="Only hours" locale="en-US" :minutes="false" :seconds="false" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example6PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5.mb-3.mb-sm-0
      CTimePicker(label="Only hours and minutes" locale="en-US" :seconds="false")
    div.col-sm-6.col-lg-5
      CTimePicker(label="Only hours" locale="en-US" :minutes="false" :seconds="false")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example7Code = `<template>
  <div class="row">
    <div class="col-sm-6 col-lg-5">
      <CTimePicker
        locale="en-US"
        :hours="[1, 3, 5, 7]"
        :minutes="[0, 15, 30, 45]"
        :seconds="(s) => s < 20"
      />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example7PugCode = `<template lang="pug">
  div.row
    div.col-sm-6.col-lg-5
      CTimePicker(
        locale="en-US"
        :hours="[1, 3, 5, 7]"
        :minutes="[0, 15, 30, 45]"
        :seconds="(s) => s < 20"
      )
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example8PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example9Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker placeholder="入住日期" locale="zh-CN" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example9PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(placeholder="入住日期" locale="zh-CN")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example10Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker placeholder="日付を選択" locale="ja" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example10PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(placeholder="日付を選択" locale="ja")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example11Code = `<template>
  <div class="row">
    <div class="col-lg-4">
      <CTimePicker placeholder="날짜 선택" locale="ko" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example11PugCode = `<template lang="pug">
  div.row
    div.col-lg-4
      CTimePicker(placeholder="날짜 선택" locale="ko")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example12Code = `<template>
  <div class="row" dir="rtl">
    <div class="col-lg-4">
      <CTimePicker placeholder="בחר תאריך" locale="he-IL" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example12PugCode = `<template lang="pug">
  div.row(dir="rtl")
    div.col-lg-4
      CTimePicker(placeholder="בחר תאריך" locale="he-IL")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example13Code = `<template>
  <div class="row" dir="rtl">
    <div class="col-lg-4">
      <CTimePicker placeholder="تاریخ شروع" locale="fa-IR" />
    </div>
  </div>
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

const example13PugCode = `<template lang="pug">
  div.row(dir="rtl")
    div.col-lg-4
      CTimePicker(placeholder="تاریخ شروع" locale="fa-IR")
</template>

<script setup>
import { CTimePicker } from '@coreui/vue-pro'
<\/script>`

</script>
