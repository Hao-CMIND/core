<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CForm>
      <div class="mb-3">
        <CPasswordInput :label="c[3][0]" :placeholder="c[4]" />
      </div>
      <div class="mb-3">
        <CPasswordInput :label="c[3][1]" :placeholder="c[4]" :value="c[5]" />
      </div>
      <div>
        <CPasswordInput v-model="password" :label="c[3][2]" :placeholder="c[4]" />
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CPasswordInput
      v-for="item in sizeItems"
      :key="item[0]"
      :size="item[1]"
      :placeholder="c[8](item[0])"
      :aria-label="c[9](item[0])"
    />
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CPasswordInput
      v-for="item in disabledItems"
      :key="item[0]"
      :placeholder="c[9](item[0])"
      :aria-label="c[10](item[0])"
      disabled
      :read-only="item[1]"
    />
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CPasswordInput
      :placeholder="c[9](c[6])"
      :aria-label="c[10](c[6])"
      :value="c[7]"
      read-only
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CForm from '@/coreui/components/CForm.vue'
import CPasswordInput from '@/coreui/components/CPasswordInput.vue'

const sizeItems = [
  ['Large', 'lg'],
  ['Default', undefined],
  ['Small', 'sm']
]

const disabledItems = [
  ['Disabled', false],
  ['Disabled readonly', true]
]

const c = [
  'template',
  'CForm',
  'CPasswordInput',
  ['Password', 'Password with value', 'Password with v-model value'],
  'Enter your password',
  'Top secret',
  'Readonly',
  'You can copy this',
  (s) => `${s} password input`,
  (s) => `${s} input`,
  (s) => `${s} input example`,
  (hasForm) =>
    `<script setup>${hasForm ? `\nimport { ${c[1]} } from '@coreui/vue'` : ''}\nimport { ${c[2]} } from '@coreui/vue-pro'${hasForm ? `\nimport { ref } from 'vue'\nconst password = ref('${c[5]}')` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

// example 1
const password = ref(c[5])

const sc = [c[11](true), c[11](false)]
const s = Array(2).fill('')

for (const [label, sz] of sizeItems) {
  const szAttr = sz ? `size="${sz}" ` : ''
  const attrs = `${szAttr}placeholder="${c[8](label)}" aria-label="${c[9](label)}"`
  s[0] += `\n  <${c[2]} ${attrs} />`
  s[1] += `\n  ${c[2]}(${attrs})`
}

const roAttrs = `    placeholder="${c[9](c[6])}"\n    aria-label="${c[10](c[6])}"\n    value="${c[7]}"\n    read-only`

const ex = [
  [
    `  <${c[1]}>
    <div class="mb-3">
      <${c[2]} label="${c[3][0]}" placeholder="${c[4]}" />
    </div>
    <div class="mb-3">
      <${c[2]}
        label="${c[3][1]}"
        placeholder="${c[4]}"
        value="${c[5]}"
      />
    </div>
    <div>
      <${c[2]}
        v-model="password"
        label="${c[3][2]}"
        placeholder="${c[4]}"
      />
    </div>
  </${c[1]}>`,
    `  ${c[1]}
    div.mb-3
      ${c[2]}(label="${c[3][0]}" placeholder="${c[4]}")
    div.mb-3
      ${c[2]}(label="${c[3][1]}" placeholder="${c[4]}" value="${c[5]}")
    div
      ${c[2]}(v-model="password" label="${c[3][2]}" placeholder="${c[4]}")`,
    0
  ],
  [s[0].slice(1), s[1].slice(1), 1],
  [
    `  <${c[2]} placeholder="${c[9](disabledItems[0][0])}" aria-label="${c[10](disabledItems[0][0])}" disabled />
  <${c[2]}
    placeholder="${c[9](disabledItems[1][0])}"
    aria-label="${c[10](disabledItems[1][0])}"
    disabled
    read-only
  />`,
    `  ${c[2]}(placeholder="${c[9](disabledItems[0][0])}" aria-label="${c[10](disabledItems[0][0])}" disabled)
  ${c[2]}(placeholder="${c[9](disabledItems[1][0])}" aria-label="${c[10](disabledItems[1][0])}" disabled read-only)`,
    1
  ],
  [
    `  <${c[2]}\n${roAttrs}\n  />`,
    `  ${c[2]}(\n${roAttrs}\n  )`,
    1
  ]
].map(([h, p, i]) => [c[12](h, sc[i]), c[13](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[2],
    note: '此元件設定 inheritAttrs: false，其餘屬性（如 placeholder、name、aria-describedby）與 class 套用在 <input>；aria-describedby 為字串時會作為 text 與無效回饋的 id。',
    props: [
      {
        name: 'ariaLabelToggler',
        type: 'string',
        default: "'Toggle password visibility'",
        desc: '顯示／隱藏密碼按鈕的 aria-label。'
      },
      {
        name: 'delay',
        type: 'boolean | number',
        default: 'false',
        desc: '延遲回寫 v-model 與觸發 change；true 為 500 毫秒，數字為指定毫秒，false 則即時。'
      },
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
        name: 'floatingClassName',
        type: 'string',
        desc: '浮動標籤容器的額外 class；設定 floatingLabel 時會一併加上 form-password。'
      },
      {
        name: 'floatingLabel',
        type: 'string',
        desc: '浮動標籤文字；設定後控制項與標籤會包在 form-floating 容器內（標籤置於控制項之後）。同時有 label 時，標籤文字優先使用 label slot 或 label prop。'
      },
      { name: 'id', type: 'string', desc: '設定在控制項的 id，並作為標籤的 for。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '標示為無效狀態，控制項加上 is-invalid class。' },
      { name: 'label', type: 'string', desc: '控制項上方的標籤文字（label.form-label）。' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: '設為唯讀。' },
      {
        name: 'showPassword',
        type: 'boolean',
        default: 'false',
        desc: '初始是否顯示密碼明文；只作為初始值，之後變更此 prop 不會同步。'
      },
      { name: 'size', type: "'sm' | 'lg'", desc: '輸入框尺寸，套用 form-control-{size} class（程式未限制可用值）。' },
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
      { name: 'valid', type: 'boolean', default: 'false', desc: '標示為有效狀態，控制項加上 is-valid class。' },
      { name: 'value', type: 'string', desc: '輸入框初始值；未提供 modelValue 時使用。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '密碼值（string）；每次輸入內容改變就更新，若設定 delay 則延遲後才回傳。'
      }
    ],
    events: [
      {
        name: 'change',
        args: '(value: string)',
        desc: '輸入值改變時觸發（並非原生 change 事件，參數為字串值），與 update:modelValue 同時觸發，同樣受 delay 影響。'
      }
    ]
  }
]
</script>
