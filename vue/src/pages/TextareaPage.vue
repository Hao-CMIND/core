<template>
  <template v-for="(item, idx) in sections" :key="item.id">
    <h2 :id="item.id">{{ item.title }}</h2>
    <TestDocCard :code="ex[idx][0]" :pug-code="ex[idx][1]">
      <CFormTextarea v-bind="item.props"></CFormTextarea>
    </TestDocCard>
  </template>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CFormTextarea from '@/coreui/components/CFormTextarea.vue'

const c = [
  'template',
  'CFormTextarea',
  'CFormLabel',
  'CFormText',
  'CFormFeedback',
  'exampleFormControlTextarea1',
  'Example textarea',
  'Must be 8-20 words long.',
  'Disabled textarea',
  'Disabled textarea example',
  'Readonly textarea',
  'Readonly textarea example',
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sections = [
  {
    id: 'example',
    title: 'Example',
    props: {
      id: c[5],
      label: c[6],
      rows: '3',
      text: c[7]
    }
  },
  {
    id: 'disabled',
    title: 'Disabled',
    props: {
      class: 'mb-3',
      placeholder: c[8],
      'aria-label': c[9],
      disabled: true
    }
  },
  {
    id: 'readonly',
    title: 'Readonly',
    props: {
      placeholder: c[10],
      'aria-label': c[11],
      disabled: true,
      readonly: true
    }
  }
]

const sc = [c[12]([c[1]])]
const s = ['']

const ex = [
  [
    `  <${c[1]}\n    id="${c[5]}"\n    label="${c[6]}"\n    rows="3"\n    text="${c[7]}"\n  ></${c[1]}>`,
    `  ${c[1]}#${c[5]}(label="${c[6]}" rows="3" text="${c[7]}")`,
    0
  ],
  [
    `  <${c[1]}\n    class="mb-3"\n    placeholder="${c[8]}"\n    aria-label="${c[9]}"\n    disabled\n  ></${c[1]}>`,
    `  ${c[1]}.mb-3(placeholder="${c[8]}" aria-label="${c[9]}" disabled)`,
    0
  ],
  [
    `  <${c[1]}\n    placeholder="${c[10]}"\n    aria-label="${c[11]}"\n    disabled\n    readonly\n  ></${c[1]}>`,
    `  ${c[1]}(placeholder="${c[10]}" aria-label="${c[11]}" disabled readonly)`,
    0
  ]
].map(([h, p, i]) => [c[13](h, sc[i]), c[14](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '其餘屬性（如 placeholder、name、aria-describedby）只會套用在控制項本身，不會套用到標籤、說明文字等外層元素；aria-describedby 為字串時會作為 text 與無效回饋的 id。',
    props: [
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用控制項。' },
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
      { name: 'id', type: 'string', desc: '設定在控制項的 id，並作為標籤的 for。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '標示為無效狀態，控制項加上 is-invalid class。' },
      { name: 'label', type: 'string', desc: '控制項上方的標籤文字（label.form-label）。' },
      {
        name: 'plainText',
        type: 'boolean',
        default: 'false',
        desc: '以純文字樣式顯示（form-control-plaintext 取代 form-control）。'
      },
      { name: 'readonly', type: 'boolean', default: 'false', desc: '設為唯讀。' },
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
        desc: '文字內容（string），在 input 與 change 事件都會回傳 textarea.value；modelValue 為空字串或 undefined 時不會寫入 value。'
      }
    ],
    events: [
      {
        name: 'change',
        args: '(event: Event)',
        desc: 'textarea 的 change 事件，先於 update:modelValue 觸發。'
      },
      { name: 'input', args: '(event: Event)', desc: 'textarea 的 input 事件，先於 update:modelValue 觸發。' }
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
