<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :code="example1Code" :pug-code="example1PugCode">
    <CRangeSlider :value="[25, 75]" :labels="['Low', 'Medium', 'High']" />
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="example2Code" :pug-code="example2PugCode">
    <CRangeSlider v-model="selected" :labels="['Low', 'Medium', 'High']" />
    <div class="mt-3">Selected value: {{ selected }}</div>
  </TestDocCard>
  <h2 id="basic-vue-range-slider">Basic Vue Range Slider</h2>
  <TestDocCard :code="example3Code" :pug-code="example3PugCode">
    <CRangeSlider :value="50" />
  </TestDocCard>
  <h2 id="multiple-handles">Multiple handles</h2>
  <TestDocCard :code="example4Code" :pug-code="example4PugCode">
    <CRangeSlider class="mb-3" :value="[20, 40]" />
    <CRangeSlider class="mb-3" :value="[20, 40, 60]" />
    <CRangeSlider class="mb-3" :value="[20, 40, 60, 80]" />
  </TestDocCard>
  <h2 id="vertical-range-slider">Vertical Range Slider</h2>
  <TestDocCard :code="example5Code" :pug-code="example5PugCode">
    <div class="d-flex">
      <CRangeSlider class="me-3" :value="20" vertical />
      <CRangeSlider class="me-3" :value="[20, 80]" vertical />
      <CRangeSlider :value="[20, 80, 100]" vertical />
    </div>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="example6Code" :pug-code="example6PugCode">
    <CRangeSlider class="mb-3" :value="50" disabled />
    <CRangeSlider :value="[50, 75]" disabled />
  </TestDocCard>
  <h2 id="min-and-max">Min and max</h2>
  <TestDocCard :code="example7Code" :pug-code="example7PugCode">
    <CRangeSlider class="mb-3" :min="-50" :max="150" :value="50" />
    <CRangeSlider :min="-50" :max="150" :value="[50, 75]" />
  </TestDocCard>
  <h2 id="steps">Steps</h2>
  <TestDocCard :code="example8Code" :pug-code="example8PugCode">
    <CRangeSlider class="mb-3" :step="0.25" :value="50" />
    <CRangeSlider :step="0.25" :value="[50, 75]" />
  </TestDocCard>
  <h2 id="distance">Distance</h2>
  <TestDocCard :code="example9Code" :pug-code="example9PugCode">
    <CRangeSlider :distance="10" :value="[50, 75]" />
  </TestDocCard>
  <h2 id="labels">Labels</h2>
  <TestDocCard :code="example10Code" :pug-code="example10PugCode">
    <CRangeSlider :labels="['Start', 'Middle', 'End']" :value="[30, 70]" />
  </TestDocCard>
  <h3 id="labels-customization">Labels customization</h3>
  <TestDocCard :code="example11Code" :pug-code="example11PugCode">
    <CRangeSlider
      :min="-50"
      :max="100"
      :labels="[
        {
          value: -50,
          label: '-50°C',
          className: 'text-info',
        },
        {
          value: 0,
          label: '0°C',
          style: {
            fontWeight: 'bold',
          },
        },
        {
          value: 20,
          label: '20°C',
          className: ['text-warning'],
        },
        {
          value: 100,
          label: '100°C',
          className: 'text-danger',
        },
      ]"
      :tooltips-format="(value) => `${value}°C`"
      :value="[-10, 40]"
    />
  </TestDocCard>
  <h3 id="clickable-labels">Clickable labels</h3>
  <TestDocCard :code="example12Code" :pug-code="example12PugCode">
    <CRangeSlider :clickable-labels="false" :labels="['Low', 'Medium', 'High']" :value="[20, 80]" />
  </TestDocCard>
  <h2 id="tooltips">Tooltips</h2>
  <TestDocCard :code="example13Code" :pug-code="example13PugCode">
    <CRangeSlider :tooltips="false" :value="[40, 60]" />
  </TestDocCard>
  <h3 id="tooltips-formatting">Tooltips formatting</h3>
  <TestDocCard :code="example14Code" :pug-code="example14PugCode">
    <CRangeSlider
      :max="1000"
      :labels="[
        {
          value: 0,
          label: '$0',
        },
        {
          value: 250,
          label: '$250',
        },
        {
          value: 500,
          label: '$500',
        },
        {
          value: 1000,
          label: '$1000',
        },
      ]"
      :tooltips-format="(value) => `$${value}`"
      :value="[100, 350]"
    />
  </TestDocCard>
  <h2 id="track">Track</h2>
  <h3 id="disable-filling">Disable filling</h3>
  <TestDocCard :code="example15Code" :pug-code="example15PugCode">
    <CRangeSlider class="mb-3" :track="false" :value="50" />
    <CRangeSlider class="mb-3" :track="false" :value="[50, 75]" />
    <CRangeSlider :track="false" :value="[25, 50, 75]" />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CRangeSlider from '@/coreui/components/CRangeSlider.vue'

// example 2
const selected = ref(2)

// ---- example code: generated verbatim from doc/range-slider.md; do not edit by hand ----
const example1Code = `<template>
  <CRangeSlider :value="[25, 75]" :labels="['Low', 'Medium', 'High']" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example1PugCode = `<template lang="pug">
  CRangeSlider(:value="[25, 75]" :labels="['Low', 'Medium', 'High']")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example2Code = `<template>
  <CRangeSlider v-model="selected" :labels="['Low', 'Medium', 'High']" />
  <div class="mt-3">Selected value: {{ selected }}</div>
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
import { ref } from 'vue'
const selected = ref(2)
<\/script>`

const example2PugCode = `<template lang="pug">
  CRangeSlider(v-model="selected" :labels="['Low', 'Medium', 'High']")
  div.mt-3 Selected value: {{ selected }}
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
import { ref } from 'vue'
const selected = ref(2)
<\/script>`

const example3Code = `<template>
  <CRangeSlider :value="50" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example3PugCode = `<template lang="pug">
  CRangeSlider(:value="50")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example4Code = `<template>
  <CRangeSlider class="mb-3" :value="[20, 40]" />
  <CRangeSlider class="mb-3" :value="[20, 40, 60]" />
  <CRangeSlider class="mb-3" :value="[20, 40, 60, 80]" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example4PugCode = `<template lang="pug">
  CRangeSlider.mb-3(:value="[20, 40]")
  CRangeSlider.mb-3(:value="[20, 40, 60]")
  CRangeSlider.mb-3(:value="[20, 40, 60, 80]")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example5Code = `<template>
  <div class="d-flex">
    <CRangeSlider class="me-3" :value="20" vertical />
    <CRangeSlider class="me-3" :value="[20, 80]" vertical />
    <CRangeSlider :value="[20, 80, 100]" vertical />
  </div>
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example5PugCode = `<template lang="pug">
  div.d-flex
    CRangeSlider.me-3(:value="20" vertical)
    CRangeSlider.me-3(:value="[20, 80]" vertical)
    CRangeSlider(:value="[20, 80, 100]" vertical)
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example6Code = `<template>
  <CRangeSlider class="mb-3" :value="50" disabled />
  <CRangeSlider :value="[50, 75]" disabled />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example6PugCode = `<template lang="pug">
  CRangeSlider.mb-3(:value="50" disabled)
  CRangeSlider(:value="[50, 75]" disabled)
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example7Code = `<template>
  <CRangeSlider class="mb-3" :min="-50" :max="150" :value="50" />
  <CRangeSlider :min="-50" :max="150" :value="[50, 75]" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example7PugCode = `<template lang="pug">
  CRangeSlider.mb-3(:min="-50" :max="150" :value="50")
  CRangeSlider(:min="-50" :max="150" :value="[50, 75]")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example8Code = `<template>
  <CRangeSlider class="mb-3" :step="0.25" :value="50" />
  <CRangeSlider :step="0.25" :value="[50, 75]" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example8PugCode = `<template lang="pug">
  CRangeSlider.mb-3(:step="0.25" :value="50")
  CRangeSlider(:step="0.25" :value="[50, 75]")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example9Code = `<template>
  <CRangeSlider :distance="10" :value="[50, 75]" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example9PugCode = `<template lang="pug">
  CRangeSlider(:distance="10" :value="[50, 75]")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example10Code = `<template>
  <CRangeSlider :labels="['Start', 'Middle', 'End']" :value="[30, 70]" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example10PugCode = `<template lang="pug">
  CRangeSlider(:labels="['Start', 'Middle', 'End']" :value="[30, 70]")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example11Code = `<template>
  <CRangeSlider
    :min="-50"
    :max="100"
    :labels="[
      {
        value: -50,
        label: '-50°C',
        className: 'text-info',
      },
      {
        value: 0,
        label: '0°C',
        style: {
          fontWeight: 'bold',
        },
      },
      {
        value: 20,
        label: '20°C',
        className: ['text-warning'],
      },
      {
        value: 100,
        label: '100°C',
        className: 'text-danger',
      },
    ]"
    :tooltips-format="(value) => \`\${value}°C\`"
    :value="[-10, 40]"
  />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example11PugCode = `<template lang="pug">
  CRangeSlider(
    :min="-50"
    :max="100"
    :labels=\`[
          {
            value: -50,
            label: '-50°C',
            className: 'text-info',
          },
          {
            value: 0,
            label: '0°C',
            style: {
              fontWeight: 'bold',
            },
          },
          {
            value: 20,
            label: '20°C',
            className: ['text-warning'],
          },
          {
            value: 100,
            label: '100°C',
            className: 'text-danger',
          },
        ]\`
    :tooltips-format="(value) => \`\${value}°C\`"
    :value="[-10, 40]"
  )
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example12Code = `<template>
  <CRangeSlider :clickable-labels="false" :labels="['Low', 'Medium', 'High']" :value="[20, 80]" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example12PugCode = `<template lang="pug">
  CRangeSlider(
    :clickable-labels="false"
    :labels="['Low', 'Medium', 'High']"
    :value="[20, 80]"
  )
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example13Code = `<template>
  <CRangeSlider :tooltips="false" :value="[40, 60]" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example13PugCode = `<template lang="pug">
  CRangeSlider(:tooltips="false" :value="[40, 60]")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example14Code = `<template>
  <CRangeSlider
    :max="1000"
    :labels="[
      {
        value: 0,
        label: '$0',
      },
      {
        value: 250,
        label: '$250',
      },
      {
        value: 500,
        label: '$500',
      },
      {
        value: 1000,
        label: '$1000',
      },
    ]"
    :tooltips-format="(value) => \`$\${value}\`"
    :value="[100, 350]"
  />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example14PugCode = `<template lang="pug">
  CRangeSlider(
    :max="1000"
    :labels=\`[
          {
            value: 0,
            label: '$0',
          },
          {
            value: 250,
            label: '$250',
          },
          {
            value: 500,
            label: '$500',
          },
          {
            value: 1000,
            label: '$1000',
          },
        ]\`
    :tooltips-format="(value) => \`$\${value}\`"
    :value="[100, 350]"
  )
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example15Code = `<template>
  <CRangeSlider class="mb-3" :track="false" :value="50" />
  <CRangeSlider class="mb-3" :track="false" :value="[50, 75]" />
  <CRangeSlider :track="false" :value="[25, 50, 75]" />
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

const example15PugCode = `<template lang="pug">
  CRangeSlider.mb-3(:track="false" :value="50")
  CRangeSlider.mb-3(:track="false" :value="[50, 75]")
  CRangeSlider(:track="false" :value="[25, 50, 75]")
</template>

<script setup>
import { CRangeSlider } from '@coreui/vue-pro'
<\/script>`

// ---- API ----
const apiItems = [
  {
    name: 'CRangeSlider',
    props: [
      {
        name: 'ariaLabels',
        type: 'string[]',
        desc: '各滑桿的 aria-label，依索引對應；僅在滑桿數量大於 1 時才會輸出 aria-label，未提供時兩顆為 "Minimum value" / "Maximum value"，其餘為 "Value n"。'
      },
      { name: 'clickableLabels', type: 'boolean', default: 'true', desc: '點擊 labels 時，是否將最接近的滑桿移動到該標籤對應的值。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用滑桿，無法拖曳、點擊軌道或點擊標籤。' },
      { name: 'distance', type: 'number', default: '0', desc: '相鄰兩顆滑桿之間至少需保持的間距（以值計算）。' },
      {
        name: 'labels',
        type: '(string | number | { label: string | number, value?: number, style?: object, className?: string })[]',
        default: '[]',
        desc: '軌道下方（垂直時為旁邊）的標籤。純字串／數字會依索引等距分佈在 min 到 max 之間；物件可用 value 指定位置、label 指定顯示內容，並可用 style、className 自訂樣式。'
      },
      { name: 'max', type: 'number', default: '100', desc: '最大值。' },
      { name: 'min', type: 'number', default: '0', desc: '最小值。' },
      {
        name: 'modelValue',
        type: 'number | number[]',
        desc: '目前的值，搭配 v-model 使用；傳入數字會視為單一滑桿。注意事件回傳永遠是陣列。'
      },
      {
        name: 'name',
        type: 'string | string[]',
        default: "''",
        desc: '滑桿 input 的 name：傳字串時各 input 為 "name-索引"，傳陣列時依索引取用；空字串則不設定 name。'
      },
      { name: 'step', type: 'number', default: '1', desc: '滑桿的步進值，同時用於點擊／拖曳軌道時的取整。' },
      { name: 'tooltips', type: 'boolean', default: 'true', desc: '是否在每顆滑桿上方顯示目前值的提示框。' },
      {
        name: 'tooltipsFormat',
        type: '(value: number) => string | number',
        default: 'null',
        desc: '格式化提示框顯示內容的函式，回傳字串或數字時同時作為 aria-valuetext；未提供則顯示原始值。'
      },
      {
        name: 'track',
        type: "boolean | 'fill'",
        default: "'fill'",
        desc: "是否為軌道填上選取範圍的底色；單一滑桿從最小值填到滑桿，多顆滑桿則填在最小與最大滑桿之間。true 與 'fill' 行為相同，false 則不填色。"
      },
      {
        name: 'value',
        type: 'number | number[]',
        default: '[0]',
        desc: '滑桿的初始值（不使用 v-model 時）；陣列長度決定滑桿數量，prop 改變時會同步更新。modelValue 有值時以 modelValue 為準。'
      },
      { name: 'vertical', type: 'boolean', default: 'false', desc: '改為垂直方向顯示。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '雙向綁定目前的值；回寫的值永遠是 number[]（即使只有一顆滑桿）。'
      }
    ],
    events: [
      { name: 'change', args: '(value: number[])', desc: '輸入、拖曳、點擊軌道或點擊標籤造成值改變時觸發，回傳所有滑桿的目前值；與 update:modelValue 同時觸發。' }
    ]
  }
]

</script>
