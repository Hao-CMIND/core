<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CFormRange id="customRange1" label="Example range" />
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CFormRange id="disabledRange" disabled label="Disabled range" />
  </TestDocCard>
  <h2 id="min-and-max">Min and max</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CFormRange id="customRange2" label="Example range" :min="0" :max="5" :value="3" />
  </TestDocCard>
  <h2 id="steps">Steps</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CFormRange id="customRange3" label="Example range" :min="0" :max="5" :step="0.5" :value="3" />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CFormRange from '@/coreui/components/CFormRange.vue'

// ---- example code: generated verbatim from doc/range.md; do not edit by hand ----
const example1Code = `<template>
  <CFormRange id="customRange1" label="Example range" />
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example1PugCode = `<template lang="pug">
  CFormRange#customRange1(label="Example range")
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example2Code = `<template>
  <CFormRange id="disabledRange" disabled label="Disabled range" />
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example2PugCode = `<template lang="pug">
  CFormRange#disabledRange(disabled label="Disabled range")
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example3Code = `<template>
  <CFormRange id="customRange2" label="Example range" :min="0" :max="5" :value="3" />
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example3PugCode = `<template lang="pug">
  CFormRange#customRange2(label="Example range" :min="0" :max="5" :value="3")
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example4Code = `<template>
  <CFormRange id="customRange3" label="Example range" :min="0" :max="5" :step="0.5" :value="3" />
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

const example4PugCode = `<template lang="pug">
  CFormRange#customRange3(label="Example range" :min="0" :max="5" :step="0.5" :value="3")
</template>

<script setup>
import { CFormRange } from '@coreui/vue'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CFormRange',
    note: '其餘屬性（如 id、name）會套用在 <input type="range">；標籤的 for 取自 id 屬性，需自行設定 id 才能與標籤關聯。',
    props: [
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用滑桿。' },
      { name: 'label', type: 'string', desc: '滑桿上方的標籤文字（label.form-label）。' },
      { name: 'max', type: 'number', desc: '最大值。' },
      { name: 'min', type: 'number', desc: '最小值。' },
      { name: 'readonly', type: 'boolean', default: 'false', desc: '設定 input 的 readonly 屬性。' },
      { name: 'step', type: 'number', desc: '步進值。' },
      { name: 'value', type: 'number', desc: '滑桿的值；未提供 modelValue 時使用。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '滑桿的值，型別為 string（回傳 input.value）；只在 change 事件（放開滑桿）時更新，拖曳過程中不會更新。'
      }
    ],
    events: [
      { name: 'change', args: '(event: Event)', desc: 'input 的 change 事件，先於 update:modelValue 觸發。' }
    ],
    slots: [ { name: 'label', desc: '自訂標籤內容，取代 label prop；仍需設定 label prop 才會渲染標籤。' } ]
  }
]

</script>
