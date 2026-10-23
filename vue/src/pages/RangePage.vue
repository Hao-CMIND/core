<template>
  <h2 id="overview">Overview</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CFormRange id="customRange1" :label="c[2]" />
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CFormRange id="disabledRange" disabled :label="c[3]" />
  </TestDocCard>
  <h2 id="min-and-max">Min and max</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CFormRange id="customRange2" :label="c[2]" :min="0" :max="5" :value="3" />
  </TestDocCard>
  <h2 id="steps">Steps</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CFormRange id="customRange3" :label="c[2]" :min="0" :max="5" :step="0.5" :value="3" />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CFormRange from '@/coreui/components/CFormRange.vue'

const c = [
  'template',
  'CFormRange',
  'Example range',
  'Disabled range',
  ':min="0" :max="5"',
  ':value="3"',
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sc = [c[6]([c[1]])]

const ex = [
  [`  <${c[1]} id="customRange1" label="${c[2]}" />`, `  ${c[1]}#customRange1(label="${c[2]}")`, 0],
  [`  <${c[1]} id="disabledRange" disabled label="${c[3]}" />`, `  ${c[1]}#disabledRange(disabled label="${c[3]}")`, 0],
  [`  <${c[1]} id="customRange2" label="${c[2]}" ${c[4]} ${c[5]} />`, `  ${c[1]}#customRange2(label="${c[2]}" ${c[4]} ${c[5]})`, 0],
  [`  <${c[1]} id="customRange3" label="${c[2]}" ${c[4]} :step="0.5" ${c[5]} />`, `  ${c[1]}#customRange3(label="${c[2]}" ${c[4]} :step="0.5" ${c[5]})`, 0]
].map(([h, p, i]) => [c[7](h, sc[i]), c[8](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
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
    slots: [{ name: 'label', desc: '自訂標籤內容，取代 label prop；仍需設定 label prop 才會渲染標籤。' }]
  }
]
</script>
