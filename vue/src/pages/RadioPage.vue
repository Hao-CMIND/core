<template>
  <h2 id="radios">Radios</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CFormCheck
      v-for="item in defaultRadios"
      :id="item.id"
      :key="item.id"
      :type="c[2]"
      name="flexRadioDefault"
      :label="item.label"
      :checked="item.checked"
    />
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CFormCheck
      v-for="(val, idx) in vModelRadios"
      :id="`flexRadioVModel${idx + 1}`"
      :key="val"
      v-model="picked"
      :type="c[2]"
      inline
      :label="val"
      :value="val"
    />
    <div>Picked: {{ picked }}</div>
  </TestDocCard>
  <h3 id="disabled">Disabled</h3>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CFormCheck
      v-for="item in disabledRadios"
      :id="item.id"
      :key="item.id"
      :type="c[2]"
      name="flexRadioDisabled"
      :label="item.label"
      :checked="item.checked"
      disabled
    />
  </TestDocCard>
  <h2 id="default-stacked">Default (stacked)</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CFormCheck
      v-for="item in stackedRadios"
      :id="item.id"
      :key="item.id"
      :type="c[2]"
      name="exampleRadios"
      :value="item.value"
      :label="item.label"
      :checked="item.checked"
      :disabled="item.disabled"
    />
  </TestDocCard>
  <h2 id="inline">Inline</h2>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CFormCheck
      v-for="item in inlineRadios"
      :id="item.id"
      :key="item.id"
      inline
      :type="c[2]"
      name="inlineRadioOptions"
      :value="item.value"
      :label="item.label"
      :disabled="item.disabled"
    />
  </TestDocCard>
  <h2 id="reverse">Reverse</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CFormCheck
      v-for="item in reverseRadios"
      :id="item.id"
      :key="item.id"
      reverse
      :type="c[2]"
      :value="item.value"
      :label="item.label"
      :disabled="item.disabled"
    />
  </TestDocCard>
  <h2 id="without-labels">Without labels</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CFormCheck id="radioNoLabel" :type="c[2]" name="radioNoLabel" value="" aria-label="..." />
  </TestDocCard>
  <h2 id="toggle-buttons">Toggle buttons</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CFormCheck
      v-for="item in toggleRadios"
      :id="item.id"
      :key="item.id"
      :button="{ color: 'secondary' }"
      :type="c[2]"
      name="options"
      autocomplete="off"
      :label="item.label"
      :checked="item.checked"
      :disabled="item.disabled"
    />
  </TestDocCard>
  <h3 id="outlined-styles">Outlined styles</h3>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CFormCheck
      v-for="item in outlinedRadios"
      :id="item.id"
      :key="item.id"
      :button="{ color: item.color, variant: 'outline' }"
      :type="c[2]"
      name="options-outlined"
      autocomplete="off"
      :label="c[11]"
      :checked="item.checked"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import CFormCheck from '@/coreui/components/CFormCheck.vue'

// example 2
const picked = ref('Four')

const c = [
  'template',
  'CFormCheck',
  'radio',
  'Default radio',
  'Checked radio',
  'Disabled radio',
  'Disabled checked radio',
  'Second default radio',
  'Reverse radio',
  'Disabled reverse radio',
  'Checked',
  'Radio',
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const defaultRadios = [
  { id: 'flexRadioDefault1', label: c[3] },
  { id: 'flexRadioDefault2', label: c[4], checked: true }
]

const vModelRadios = ['One', 'Two', 'Three', 'Four', 'Five']

const disabledRadios = [
  { id: 'flexRadioDisabled', label: c[5] },
  { id: 'flexRadioCheckedDisabled', label: c[6], checked: true }
]

const stackedRadios = [
  { id: 'exampleRadios1', value: 'option1', label: c[3], checked: true },
  { id: 'exampleRadios2', value: 'option2', label: c[7] },
  { id: 'exampleRadios3', value: 'option3', label: c[5], disabled: true }
]

const inlineRadios = [
  { id: 'inlineCheckbox1', value: 'option1', label: '1' },
  { id: 'inlineCheckbox2', value: 'option2', label: '2' },
  { id: 'inlineCheckbox3', value: 'option3', label: '3 (disabled)', disabled: true }
]

const reverseRadios = [
  { id: 'reverseOption1', value: 'option1', label: c[8] },
  { id: 'reverseOption2', value: 'option2', label: c[9], disabled: true }
]

const toggleRadios = [
  { id: 'option1', label: c[10], checked: true },
  { id: 'option2', label: c[11] },
  { id: 'option3', label: c[11], disabled: true },
  { id: 'option4', label: c[11] }
]

const outlinedRadios = [
  { id: 'success-outlined', color: 'success', checked: true },
  { id: 'danger-outlined', color: 'danger' }
]

const sc = [
  c[12]([c[1]]),
  c[12]([c[1]], "import { ref } from 'vue'\nconst picked = ref('Four')")
]

const s = Array(16).fill('')

for (const { id, label, checked } of defaultRadios) {
  if (checked) {
    s[0] += `\n  <${c[1]}\n    id="${id}"\n    type="${c[2]}"\n    name="flexRadioDefault"\n    label="${label}"\n    checked\n  />`
    s[1] += `\n  ${c[1]}#${id}(\n    type="${c[2]}"\n    name="flexRadioDefault"\n    label="${label}"\n    checked\n  )`
  } else {
    s[0] += `\n  <${c[1]} id="${id}" type="${c[2]}" name="flexRadioDefault" label="${label}" />`
    s[1] += `\n  ${c[1]}#${id}(type="${c[2]}" name="flexRadioDefault" label="${label}")`
  }
}

for (const [idx, val] of vModelRadios.entries()) {
  const id = `flexRadioVModel${idx + 1}`
  if (idx < 2) {
    s[2] += `\n  <${c[1]} id="${id}" v-model="picked" type="${c[2]}" inline label="${val}" value="${val}" />`
  } else {
    s[2] += `\n  <${c[1]}\n    id="${id}"\n    v-model="picked"\n    type="${c[2]}"\n    inline\n    label="${val}"\n    value="${val}"\n  />`
  }
  s[3] += `\n  ${c[1]}#${id}(v-model="picked" type="${c[2]}" inline label="${val}" value="${val}")`
}
s[2] += '\n  <div>Picked: {{ picked }}</div>'
s[3] += '\n  div Picked: {{ picked }}'

for (const { id, label, checked } of disabledRadios) {
  const chk = checked ? '\n    checked' : ''
  s[4] += `\n  <${c[1]}\n    id="${id}"\n    type="${c[2]}"\n    name="flexRadioDisabled"\n    label="${label}"${chk}\n    disabled\n  />`
  s[5] += `\n  ${c[1]}#${id}(\n    type="${c[2]}"\n    name="flexRadioDisabled"\n    label="${label}"${chk}\n    disabled\n  )`
}

for (const { id, value, label, checked, disabled } of stackedRadios) {
  const extra = `${checked ? '\n    checked' : ''}${disabled ? '\n    disabled' : ''}`
  s[6] += `\n  <${c[1]}\n    id="${id}"\n    type="${c[2]}"\n    name="exampleRadios"\n    value="${value}"\n    label="${label}"${extra}\n  />`
  s[7] += `\n  ${c[1]}#${id}(\n    type="${c[2]}"\n    name="exampleRadios"\n    value="${value}"\n    label="${label}"${extra}\n  )`
}

for (const { id, value, label, disabled } of inlineRadios) {
  const dis = disabled ? '\n    disabled' : ''
  s[8] += `\n  <${c[1]}\n    id="${id}"\n    inline\n    type="${c[2]}"\n    name="inlineRadioOptions"\n    value="${value}"\n    label="${label}"${dis}\n  />`
  s[9] += `\n  ${c[1]}#${id}(\n    inline\n    type="${c[2]}"\n    name="inlineRadioOptions"\n    value="${value}"\n    label="${label}"${dis}\n  )`
}

for (const { id, value, label, disabled } of reverseRadios) {
  if (disabled) {
    s[10] += `\n  <${c[1]}\n    id="${id}"\n    reverse\n    type="${c[2]}"\n    value="${value}"\n    label="${label}"\n    disabled\n  />`
    s[11] += `\n  ${c[1]}#${id}(\n    reverse\n    type="${c[2]}"\n    value="${value}"\n    label="${label}"\n    disabled\n  )`
  } else {
    s[10] += `\n  <${c[1]} id="${id}" reverse type="${c[2]}" value="${value}" label="${label}" />`
    s[11] += `\n  ${c[1]}#${id}(reverse type="${c[2]}" value="${value}" label="${label}")`
  }
}

for (const { id, label, checked, disabled } of toggleRadios) {
  const extra = `${checked ? '\n    checked' : ''}${disabled ? '\n    disabled' : ''}`
  s[12] += `\n  <${c[1]}\n    id="${id}"\n    :button="{ color: 'secondary' }"\n    type="${c[2]}"\n    name="options"\n    autocomplete="off"\n    label="${label}"${extra}\n  />`
  s[13] += `\n  ${c[1]}#${id}(\n    :button="{ color: 'secondary' }"\n    type="${c[2]}"\n    name="options"\n    autocomplete="off"\n    label="${label}"${extra}\n  )`
}

for (const { id, color, checked } of outlinedRadios) {
  const chk = checked ? '\n    checked' : ''
  s[14] += `\n  <${c[1]}\n    id="${id}"\n    :button="{ color: '${color}', variant: 'outline' }"\n    type="${c[2]}"\n    name="options-outlined"\n    autocomplete="off"\n    label="${c[11]}"${chk}\n  />`
  s[15] += `\n  ${c[1]}#${id}(\n    :button="{ color: '${color}', variant: 'outline' }"\n    type="${c[2]}"\n    name="options-outlined"\n    autocomplete="off"\n    label="${c[11]}"${chk}\n  )`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [s[2].slice(1), s[3].slice(1), 1],
  [s[4].slice(1), s[5].slice(1), 0],
  [s[6].slice(1), s[7].slice(1), 0],
  [s[8].slice(1), s[9].slice(1), 0],
  [s[10].slice(1), s[11].slice(1), 0],
  [
    `  <${c[1]} id="radioNoLabel" type="${c[2]}" name="radioNoLabel" value="" aria-label="..." />`,
    `  ${c[1]}#radioNoLabel(type="${c[2]}" name="radioNoLabel" value="" aria-label="...")`,
    0
  ],
  [s[12].slice(1), s[13].slice(1), 0],
  [s[14].slice(1), s[15].slice(1), 0]
].map(([h, p, i]) => [c[13](h, sc[i]), c[14](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '此元件設定 inheritAttrs: false，其餘屬性（name、disabled、style 等）套用在 <input>；class 例外，會套在外層容器（有 label 時為 div.form-check，hitArea 為 full 時為 <label>），沒有 label 或使用 button 時 class 不會生效。',
    props: [
      {
        name: 'button',
        type: 'object',
        desc: '傳給 CButton 的 props（如 color、variant）；設定後 input 改用 btn-check class，標籤渲染為 CButton（as="label"），且只有 label prop 或 label slot 有內容時才渲染標籤。'
      },
      { name: 'falseValue', type: 'string', desc: '取消勾選時 v-model 的值；需與 trueValue 同時設定才生效。' },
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
        name: 'hitArea',
        type: "'full'",
        desc: "設為 'full' 且有 label 時，改以 <label> 包住 input 與文字，整個區域都可點擊（input 加上 me-2）。"
      },
      { name: 'id', type: 'string', desc: '設定在 input 的 id，並作為標籤的 for。' },
      {
        name: 'indeterminate',
        type: 'boolean',
        default: 'false',
        desc: '設定 input 的 indeterminate（不確定）狀態。'
      },
      { name: 'inline', type: 'boolean', default: 'false', desc: '行內排列（form-check-inline）。' },
      {
        name: 'invalid',
        type: 'boolean',
        default: 'false',
        desc: '標示為無效狀態，容器與 input 加上 is-invalid class。'
      },
      { name: 'label', type: 'string', desc: '標籤文字；有 label 時才會以 div.form-check 包住 input 與標籤。' },
      {
        name: 'reverse',
        type: 'boolean',
        default: 'false',
        desc: '反向排列，控制項在標籤右側（form-check-reverse）。'
      },
      {
        name: 'tooltipFeedback',
        type: 'boolean',
        default: 'false',
        desc: '回饋訊息改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。'
      },
      { name: 'trueValue', type: 'string', desc: '勾選時 v-model 的值；需與 falseValue 同時設定才生效。' },
      {
        name: 'type',
        type: 'string',
        default: "'checkbox'",
        desc: "input 的 type，通常為 'checkbox' 或 'radio'。"
      },
      {
        name: 'valid',
        type: 'boolean',
        default: 'false',
        desc: '標示為有效狀態，容器與 input 加上 is-valid class。'
      },
      { name: 'value', type: 'string', desc: 'input 的 value；與 v-model 的互動方式見 v-model 說明。' }
    ],
    models: [
      {
        name: 'v-model',
        prop: 'modelValue',
        event: 'update:modelValue',
        desc: '勾選狀態，型別為 boolean | string | string[]。同時設定 trueValue 與 falseValue：回傳這兩個值之一；未設定 value：回傳 boolean（是否勾選）；設定 value 且 modelValue 為陣列：回傳加入或移除該 value 後的新陣列；設定 value 且 modelValue 為字串或未定義：勾選回傳 value、取消回傳 undefined（modelValue 為 boolean 時不會觸發更新）。'
      }
    ],
    events: [
      { name: 'change', args: '(event: Event)', desc: 'input 的 change 事件，先於 update:modelValue 觸發。' }
    ],
    slots: [{ name: 'label', desc: '自訂標籤內容，取代 label prop；使用 button 時為 CButton 的內容。' }]
  }
]
</script>
