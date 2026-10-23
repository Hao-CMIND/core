<template>
  <h2 id="default">Default</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CFormSelect :aria-label="c[6]('Default')" :options="defaultOptions"></CFormSelect>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CFormSelect
      v-for="item in sizes"
      :key="item.size"
      :size="item.size"
      class="mb-3"
      :aria-label="c[6](item.label)"
    >
      <option>{{ c[5] }}</option>
      <option v-for="opt in opts" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
    </CFormSelect>
  </TestDocCard>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CFormSelect size="lg" multiple :aria-label="c[6]('Multiple')">
      <option>{{ c[5] }}</option>
      <option v-for="opt in opts" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
    </CFormSelect>
  </TestDocCard>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CFormSelect :html-size="3" multiple :aria-label="c[6]('size 3')">
      <option>{{ c[5] }}</option>
      <option v-for="opt in opts" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
    </CFormSelect>
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CFormSelect :aria-label="c[6]('Disabled')" disabled>
      <option>{{ c[5] }}</option>
      <option v-for="opt in opts" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
    </CFormSelect>
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CFormSelect from '@/coreui/components/CFormSelect.vue'

const opts = [
  { label: 'One', value: '1' },
  { label: 'Two', value: '2' },
  { label: 'Three', value: '3' }
]

const sizes = [
  { size: 'lg', label: 'Large' },
  { size: 'sm', label: 'Small' }
]

const c = [
  'template',
  'CFormSelect',
  'CFormLabel',
  'CFormText',
  'CFormFeedback',
  'Open this select menu',
  (prefix) => `${prefix} select example`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const defaultOptions = [
  c[5],
  opts[0],
  opts[1],
  { ...opts[2], disabled: true }
]

const sc = [c[7]([c[1]])]
const s = Array(6).fill('')

s[0] = `\n    <option>${c[5]}</option>`
s[1] = `\n    option ${c[5]}`

for (const opt of opts) {
  s[0] += `\n    <option value="${opt.value}">${opt.label}</option>`
  s[1] += `\n    option(value="${opt.value}") ${opt.label}`
  const extra = opt.value === '3' ? ', disabled: true' : ''
  s[4] += `\n      { label: '${opt.label}', value: '${opt.value}'${extra} },`
}

for (const item of sizes) {
  s[2] += `\n  <${c[1]} size="${item.size}" class="mb-3" aria-label="${c[6](item.label)}">${s[0]}\n  </${c[1]}>`
  s[3] += `\n  ${c[1]}.mb-3(size="${item.size}" aria-label="${c[6](item.label)}")${s[1]}`
}

const sel = (hAttr, pAttr) => [
  `  <${c[1]} ${hAttr}>${s[0]}\n  </${c[1]}>`,
  `  ${c[1]}(${pAttr})${s[1]}`,
  0
]

const ex = [
  [
    `  <${c[1]}\n    aria-label="${c[6]('Default')}"\n    :options="[\n      '${c[5]}',${s[4]}\n    ]"\n  ></${c[1]}>`,
    `  ${c[1]}(\n    aria-label="${c[6]('Default')}"\n    :options=\`[\n      '${c[5]}',${s[4]}\n    ]\`\n  )`,
    0
  ],
  [s[2].slice(1), s[3].slice(1), 0],
  sel(`size="lg" multiple aria-label="${c[6]('Multiple')}"`, `size="lg" multiple aria-label="${c[6]('Multiple')}"`),
  sel(`:html-size="3" multiple aria-label="${c[6]('size 3')}"`, `:html-size="3" multiple aria-label="${c[6]('size 3')}"`),
  sel(`aria-label="${c[6]('Disabled')}" disabled`, `aria-label="${c[6]('Disabled')}" disabled`)
].map(([h, p, i]) => [c[8](h, sc[i]), c[9](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '其餘屬性（如 placeholder、name、aria-describedby）只會套用在控制項本身，不會套用到標籤、說明文字等外層元素；aria-describedby 為字串時會作為 text 與無效回饋的 id。',
    props: [
      {
        name: 'feedback',
        type: 'string',
        desc: '通用回饋文字，僅在 valid 或 invalid 為 true 時顯示；invalid 為 true 時套用 invalid-feedback，valid 為 true 時套用 valid-feedback。'
      },
      {
        name: 'feedbackInvalid',
        type: 'string',
        desc: '無效回饋文字，有值就會渲染（invalid-feedback），由 CSS 依控制項是否為 is-invalid 決定顯示。'
      },
      {
        name: 'feedbackValid',
        type: 'string',
        desc: '有效回饋文字，有值就會渲染（valid-feedback），由 CSS 依控制項是否為 is-valid 決定顯示。'
      },
      {
        name: 'floatingLabel',
        type: 'string',
        desc: '浮動標籤文字；設定後控制項與標籤會包在 form-floating 容器內（標籤置於控制項之後）。同時有 label 時，標籤文字優先使用 label slot 或 label prop。'
      },
      { name: 'htmlSize', type: 'number', desc: '設定 select 的 size 屬性（同時顯示的選項列數）。' },
      { name: 'id', type: 'string', desc: '設定在控制項的 id，並作為標籤的 for。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '標示為無效狀態，控制項加上 is-invalid class。' },
      { name: 'label', type: 'string', desc: '控制項上方的標籤文字（label.form-label）。' },
      { name: 'multiple', type: 'boolean', default: 'false', desc: '允許多選。' },
      {
        name: 'options',
        type: '(string | { label: string, value?: string, disabled?: boolean, selected?: boolean })[]',
        desc: '選項陣列；字串直接作為選項文字，物件以 label 為文字、value 為值。未設定時改用預設 slot 放入 option。'
      },
      { name: 'size', type: "'sm' | 'lg'", desc: '選單尺寸，套用 form-select-{size} class。' },
      {
        name: 'text',
        type: 'string',
        desc: '控制項下方的說明文字（form-text）；若有設定 aria-describedby 屬性，會作為其 id。'
      },
      {
        name: 'tooltipFeedback',
        type: 'boolean',
        default: 'false',
        desc: '回饋訊息改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。'
      },
      { name: 'valid', type: 'boolean', default: 'false', desc: '標示為有效狀態，控制項加上 is-valid class。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '選取值（string | string[]），change 時單選回傳 string、multiple 回傳 string[]；單選時 modelValue 為真值才會設定 value，multiple 時 options 中 value 包含於 modelValue 的選項會被選取。'
      }
    ],
    events: [
      { name: 'change', args: '(event: Event)', desc: 'select 的 change 事件，先於 update:modelValue 觸發。' }
    ],
    slots: [
      { name: 'feedback', desc: '取代 feedback 的內容；仍需設定 feedback prop，且 valid 或 invalid 為 true 才會顯示。' },
      {
        name: 'feedbackInvalid',
        desc: '取代 feedbackInvalid 的內容；有此 slot 時即使沒有 feedbackInvalid prop 也會渲染。'
      },
      {
        name: 'feedbackValid',
        desc: '預期用來取代 feedbackValid 的內容，但目前程式碼實際渲染的是 feedbackInvalid slot 的內容（沒有 feedbackInvalid slot 時退回 feedbackValid prop）。'
      },
      { name: 'label', desc: '取代 label prop 的標籤內容；有此 slot 時即使沒有 label prop 也會渲染標籤。' },
      { name: 'text', desc: '取代 text prop 的說明文字內容；有此 slot 時即使沒有 text prop 也會渲染。' }
    ]
  },
  {
    name: c[2],
    props: [
      {
        name: 'customClassName',
        type: 'string | string[]',
        desc: '自訂 label 的 class；有設定時會取代預設的 form-label（而非附加）。'
      }
    ]
  },
  {
    name: c[3],
    props: [{ name: 'as', type: 'string', default: "'div'", desc: '渲染說明文字所用的 HTML 標籤。' }]
  },
  {
    name: c[4],
    props: [
      { name: 'as', type: 'string', default: "'div'", desc: '渲染回饋訊息所用的 HTML 標籤。' },
      {
        name: 'invalid',
        type: 'boolean',
        default: 'false',
        desc: '套用無效回饋樣式（invalid-feedback；搭配 tooltip 時為 invalid-tooltip）。'
      },
      {
        name: 'tooltip',
        type: 'boolean',
        default: 'false',
        desc: '改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。'
      },
      {
        name: 'valid',
        type: 'boolean',
        default: 'false',
        desc: '套用有效回饋樣式（valid-feedback；搭配 tooltip 時為 valid-tooltip）。'
      }
    ]
  }
]
</script>
