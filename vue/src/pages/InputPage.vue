<template>
  <h2 id="example">Example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CForm>
      <CFormInput
        :id="c[8]"
        type="email"
        :label="c[9]"
        :placeholder="c[10]"
        :text="c[11]"
        :aria-describedby="c[12]"
      />
    </CForm>
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CFormInput
      v-for="item in sizingItems"
      :key="item.label"
      type="text"
      class="mb-3"
      :size="item.size"
      :placeholder="c[24](item.label)"
      :aria-label="c[25](item.aria)"
    />
  </TestDocCard>
  <h2 id="disabled">Disabled</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <template v-for="(item, idx) in disabledItems" :key="idx">
      <CFormInput
        type="text"
        :placeholder="item.placeholder"
        :aria-label="c[13]"
        disabled
        :readonly="item.readonly || undefined"
      />
      <br />
    </template>
  </TestDocCard>
  <h2 id="readonly">Readonly</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CFormInput type="text" :placeholder="c[14]" :aria-label="c[15]" readonly />
  </TestDocCard>
  <h2 id="readonly-plain-text">Readonly plain text</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CRow v-for="item in plainTextItems" :key="item.id1" class="mb-3">
      <CFormLabel :for="item.id1" class="col-sm-2 col-form-label">{{ item.label }}</CFormLabel>
      <div class="col-sm-10">
        <CFormInput
          :id="item.id1"
          :type="item.type"
          :value="item.value"
          :readonly="item.plain || undefined"
          :plain-text="item.plain || undefined"
        />
      </div>
    </CRow>
  </TestDocCard>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CForm class="row g-3">
      <div v-for="item in plainTextItems" :key="item.id2" class="col-auto">
        <CFormLabel :for="item.id2" class="visually-hidden">{{ item.label }}</CFormLabel>
        <CFormInput
          :id="item.id2"
          :type="item.type"
          :value="item.value"
          :placeholder="item.placeholder"
          :readonly="item.plain || undefined"
          :plain-text="item.plain || undefined"
        />
      </div>
      <div class="col-auto">
        <CButton type="submit" color="primary" class="mb-3">{{ c[19] }}</CButton>
      </div>
    </CForm>
  </TestDocCard>
  <h2 id="file-input">File input</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <div v-for="(item, idx) in fileItems" :key="item.id" :class="idx < 4 ? 'mb-3' : undefined">
      <CFormInput
        :id="item.id"
        type="file"
        :size="item.size"
        :label="c[26](item.label)"
        :multiple="item.multiple || undefined"
        :disabled="item.disabled || undefined"
      />
    </div>
  </TestDocCard>
  <h2 id="color">Color</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CFormInput :id="c[20]" type="color" :label="c[21]" :title="c[22]" :value="c[23]" />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import CForm from '@/coreui/components/CForm.vue'
import CFormInput from '@/coreui/components/CFormInput.vue'
import CRow from '@/coreui/components/CRow.vue'
import CFormLabel from '@/coreui/components/CFormLabel.vue'
import CButton from '@/coreui/components/CButton.vue'

const c = [
  'template',
  'CFormInput',
  'CForm',
  'CRow',
  'CFormLabel',
  'CButton',
  'CFormText',
  'CFormFeedback',
  'exampleFormControlInput1',
  'Email address',
  'name@example.com',
  'Must be 8-20 characters long.',
  'exampleFormControlInputHelpInline',
  'Disabled input example',
  'Readonly input here...',
  'readonly input example',
  'Email',
  'Password',
  'email@example.com',
  'Confirm identity',
  'exampleColorInput',
  'Color picker',
  'Choose your color',
  '#563d7c',
  (label) => `${label} input`,
  (aria) => `${aria} input example`,
  (label) => `${label} file${label === 'Multiple' ? 's' : ''} input example`,
  (list) => `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const sizingItems = [
  { size: 'lg', label: 'Large', aria: 'lg' },
  { label: 'Default', aria: 'default' },
  { size: 'sm', label: 'Small', aria: 'sm' }
]

const disabledItems = [
  { placeholder: 'Disabled input' },
  { placeholder: 'Disabled readonly input', readonly: true }
]

const plainTextItems = [
  { id1: 'staticEmail', id2: 'staticEmail2', label: c[16], type: 'text', value: c[18], plain: true },
  { id1: 'inputPassword', id2: 'inputPassword2', label: c[17], type: 'password', placeholder: c[17] }
]

const fileItems = [
  { id: 'formFile', label: 'Default' },
  { id: 'formFileMultiple', label: 'Multiple', multiple: true },
  { id: 'formFileDisabled', label: 'Disabled', disabled: true },
  { id: 'formFileSm', label: 'Small', size: 'sm' },
  { id: 'formFileLg', label: 'Large', size: 'lg' }
]

const sc = [
  c[27]([c[2], c[1]]),
  c[27]([c[1]]),
  c[27]([c[3], c[4], c[1]]),
  c[27]([c[2], c[4], c[1], c[5]])
]

const s = Array(10).fill('')

for (const { size, label, aria } of sizingItems) {
  const sH = size ? `\n    size="${size}"` : ''
  const sP = size ? ` size="${size}"` : ''
  s[0] += `\n  <${c[1]}\n    type="text"\n    class="mb-3"${sH}\n    placeholder="${c[24](label)}"\n    aria-label="${c[25](aria)}"\n  />`
  s[1] += `\n  ${c[1]}.mb-3(type="text"${sP} placeholder="${c[24](label)}" aria-label="${c[25](aria)}")`
}

for (const { placeholder, readonly } of disabledItems) {
  const roH = readonly ? `\n    readonly` : ''
  const roP = readonly ? ' readonly' : ''
  s[2] += `\n  <${c[1]}\n    type="text"\n    placeholder="${placeholder}"\n    aria-label="${c[13]}"\n    disabled${roH}\n  />\n  <br />`
  s[3] += `\n  ${c[1]}(type="text" placeholder="${placeholder}" aria-label="${c[13]}" disabled${roP})\n  br`
}

for (const { id1, id2, label, type, value, placeholder, plain } of plainTextItems) {
  const attr1 = plain ? ` value="${value}" readonly plain-text` : ''
  const attr2 = plain ? ` value="${value}" readonly plain-text` : ` placeholder="${placeholder}"`
  s[4] += `\n  <${c[3]} class="mb-3">\n    <${c[4]} for="${id1}" class="col-sm-2 col-form-label">${label}</${c[4]}>\n    <div class="col-sm-10">\n      <${c[1]} id="${id1}" type="${type}"${attr1} />\n    </div>\n  </${c[3]}>`
  s[5] += `\n  ${c[3]}.mb-3\n    ${c[4]}.col-sm-2.col-form-label(for="${id1}") ${label}\n    div.col-sm-10\n      ${c[1]}#${id1}(type="${type}"${attr1})`
  s[6] += `\n    <div class="col-auto">\n      <${c[4]} for="${id2}" class="visually-hidden">${label}</${c[4]}>\n      <${c[1]} id="${id2}" type="${type}"${attr2} />\n    </div>`
  s[7] += `\n    div.col-auto\n      ${c[4]}.visually-hidden(for="${id2}") ${label}\n      ${c[1]}#${id2}(type="${type}"${attr2})`
}

for (let i = 0; i < fileItems.length; i++) {
  const { id, label, size, multiple, disabled } = fileItems[i]
  const clsH = i < 4 ? ' class="mb-3"' : ''
  const clsP = i < 4 ? '.mb-3' : ''
  const sAttr = size ? ` size="${size}"` : ''
  const tail = multiple ? ' multiple' : disabled ? ' disabled' : ''
  s[8] += `\n  <div${clsH}>\n    <${c[1]} id="${id}" type="file"${sAttr} label="${c[26](label)}"${tail} />\n  </div>`
  s[9] += `\n  div${clsP}\n    ${c[1]}#${id}(type="file"${sAttr} label="${c[26](label)}"${tail})`
}

const ex = [
  [
    `  <${c[2]}>\n    <${c[1]}\n      id="${c[8]}"\n      type="email"\n      label="${c[9]}"\n      placeholder="${c[10]}"\n      text="${c[11]}"\n      aria-describedby="${c[12]}"\n    />\n  </${c[2]}>`,
    `  ${c[2]}\n    ${c[1]}#${c[8]}(\n      type="email"\n      label="${c[9]}"\n      placeholder="${c[10]}"\n      text="${c[11]}"\n      aria-describedby="${c[12]}"\n    )`,
    0
  ],
  [s[0].slice(1), s[1].slice(1), 1],
  [s[2].slice(1), s[3].slice(1), 1],
  [
    `  <${c[1]}\n    type="text"\n    placeholder="${c[14]}"\n    aria-label="${c[15]}"\n    readonly\n  />`,
    `  ${c[1]}(\n    type="text"\n    placeholder="${c[14]}"\n    aria-label="${c[15]}"\n    readonly\n  )`,
    1
  ],
  [s[4].slice(1), s[5].slice(1), 2],
  [
    `  <${c[2]} class="row g-3">${s[6]}\n    <div class="col-auto">\n      <${c[5]} type="submit" color="primary" class="mb-3">${c[19]}</${c[5]}>\n    </div>\n  </${c[2]}>`,
    `  ${c[2]}.row.g-3${s[7]}\n    div.col-auto\n      ${c[5]}.mb-3(type="submit" color="primary") ${c[19]}`,
    3
  ],
  [s[8].slice(1), s[9].slice(1), 1],
  [
    `  <${c[1]}\n    id="${c[20]}"\n    type="color"\n    label="${c[21]}"\n    title="${c[22]}"\n    value="${c[23]}"\n  />`,
    `  ${c[1]}#${c[20]}(type="color" label="${c[21]}" title="${c[22]}" value="${c[23]}")`,
    1
  ]
].map(([h, p, i]) => [c[28](h, sc[i]), c[29](p, sc[i])])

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
      { name: 'size', type: "'sm' | 'lg'", desc: '輸入框尺寸，套用 form-control-{size} class。' },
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
      {
        name: 'type',
        type: 'string',
        default: "'text'",
        desc: 'input 的 type；為 color 時加上 form-control-color class。'
      },
      { name: 'valid', type: 'boolean', default: 'false', desc: '標示為有效狀態，控制項加上 is-valid class。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '輸入值（File | number | string），在 input 與 change 事件都會回傳 input.value（string）；modelValue 為空字串或 undefined 時不會寫入 value 屬性，0 則會寫入。'
      }
    ],
    events: [
      { name: 'change', args: '(event: Event)', desc: 'input 的 change 事件，先於 update:modelValue 觸發。' },
      { name: 'input', args: '(event: Event)', desc: 'input 的 input 事件，先於 update:modelValue 觸發。' }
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
    name: c[4],
    props: [
      {
        name: 'customClassName',
        type: 'string | string[]',
        desc: '自訂 label 的 class；有設定時會取代預設的 form-label（而非附加）。'
      }
    ]
  },
  {
    name: c[6],
    props: [{ name: 'as', type: 'string', default: "'div'", desc: '渲染說明文字所用的 HTML 標籤。' }]
  },
  {
    name: c[7],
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
