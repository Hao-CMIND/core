<template>
  <h2 id="checks">Checks</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CFormCheck
      v-for="item in ex1Items"
      :key="item[0]"
      :id="item[0]"
      :label="item[1]"
      :checked="item[2]"
    />
  </TestDocCard>
  <h3 id="vmodel">vModel</h3>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CFormCheck id="flexCheckDefaultVModel" v-model="checked" :label="c[2]" />
    <div>{{ c[8] }}: {{ checked }}</div>
  </TestDocCard>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CFormCheck
      v-for="name in names"
      :key="name"
      :id="name.toLowerCase()"
      v-model="checkedNames"
      :value="name"
      :label="name"
    />
    <div>{{ c[10] }}{{ checkedNames }}</div>
  </TestDocCard>
  <h2 id="indeterminate">Indeterminate</h2>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CFormCheck id="flexCheckIndeterminate" :label="c[4]" indeterminate />
  </TestDocCard>
  <h3 id="disabled">Disabled</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CFormCheck
      v-for="item in ex5Items"
      :key="item[0]"
      :label="item[0]"
      :checked="item[1]"
      disabled
    />
  </TestDocCard>
  <h2 id="default-stacked">Default (stacked)</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CFormCheck
      v-for="item in ex6Items"
      :key="item[0]"
      :id="item[0]"
      :label="item[1]"
      :disabled="item[2]"
    />
  </TestDocCard>
  <h2 id="inline">Inline</h2>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CFormCheck
      v-for="item in ex7Items"
      :key="item[0]"
      :id="`inlineCheckbox${item[0]}`"
      inline
      :value="`option${item[0]}`"
      :label="item[1]"
      :disabled="item[2]"
    />
  </TestDocCard>
  <h2 id="reverse">Reverse</h2>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CFormCheck
      v-for="item in ex8Items"
      :key="item[0]"
      :id="`reverseCheckbox${item[0]}`"
      reverse
      :value="`option${item[0]}`"
      :label="item[1]"
      :disabled="item[2]"
    />
  </TestDocCard>
  <h2 id="without-labels">Without labels</h2>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CFormCheck id="checkboxNoLabel" value="" aria-label="..." />
  </TestDocCard>
  <h2 id="toggle-buttons">Toggle buttons</h2>
  <TestDocCard
    v-for="item in toggleCards"
    :key="item[0]"
    :code="ex[item[4]][0]"
    :pug-code="ex[item[4]][1]"
  >
    <CFormCheck
      :id="item[0]"
      :button="{ color: 'primary' }"
      autocomplete="off"
      :label="item[1]"
      :checked="item[2]"
      :disabled="item[3]"
    />
  </TestDocCard>
  <h3 id="outlined-styles">Outlined styles</h3>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CFormCheck
      v-for="item in outlinedItems"
      :key="item[0]"
      :id="item[0]"
      :button="{ color: item[1], variant: 'outline' }"
      autocomplete="off"
      :label="item[2]"
      :checked="item[3]"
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
const checked = ref(true)

// example 3
const checkedNames = ref(['Andrew'])

const c = [
  'template',
  'CFormCheck',
  'Default checkbox',
  'Checked checkbox',
  'Indeterminate checkbox',
  'Disabled checkbox',
  'Disabled checked checkbox',
  'Single toggle',
  'Checked',
  'Disabled',
  'Checked names: ',
  'Reverse checkbox',
  'Disabled reverse checkbox',
  (id, btn, label, extra = '') => [
    `  <${c[1]}\n    id="${id}"\n    :button="${btn}"\n    autocomplete="off"\n    label="${label}"${extra}\n  />`,
    `  ${c[1]}#${id}(\n    :button="${btn}"\n    autocomplete="off"\n    label="${label}"${extra}\n  )`
  ],
  (list, extra = '') =>
    `<script setup>\nimport { ${list.join(', ')} } from '@coreui/vue'${extra ? `\n${extra}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

const ex1Items = [
  ['flexCheckDefault', c[2], false],
  ['flexCheckChecked', c[3], true]
]

const names = ['Lucas', 'Andrew', 'Anna']

const ex5Items = [
  [c[5], false],
  [c[6], true]
]

const ex6Items = [
  ['defaultCheck1', c[2], false],
  ['defaultCheck2', c[5], true]
]

const ex7Items = [
  [1, '1', false],
  [2, '2', false],
  [3, '3 (disabled)', true]
]

const ex8Items = [
  [1, c[11], false],
  [2, c[12], true]
]

const toggleCards = [
  ['btn-check', c[7], false, false, 9],
  ['btn-check-2', c[8], true, false, 10],
  ['btn-check-3', c[9], false, true, 11]
]

const outlinedItems = [
  ['btn-check-outlined', 'primary', c[7], false],
  ['btn-check-2-outlined', 'secondary', c[8], true]
]

const sc = [
  c[14]([c[1]]),
  c[14]([c[1]], "import { ref } from 'vue'\nconst checked = ref(true)"),
  c[14]([c[1]], "import { ref } from 'vue'\nconst checkedNames = ref(['Andrew'])")
]

const s = Array(12).fill('')

for (const [id, label, chk] of ex1Items) {
  const attr = chk ? ' checked' : ''
  s[0] += `\n  <${c[1]} id="${id}" label="${label}"${attr} />`
  s[1] += `\n  ${c[1]}#${id}(label="${label}"${attr})`
}

for (const name of names) {
  const id = name.toLowerCase()
  s[2] += `\n  <${c[1]} id="${id}" v-model="checkedNames" value="${name}" label="${name}" />`
  s[3] += `\n  ${c[1]}#${id}(v-model="checkedNames" value="${name}" label="${name}")`
}

for (const [label, chk] of ex5Items) {
  const attr = chk ? ' checked disabled' : ' disabled'
  s[4] += `\n  <${c[1]} label="${label}"${attr} />`
  s[5] += `\n  ${c[1]}(label="${label}"${attr})`
}

for (const [id, label, dis] of ex6Items) {
  const attr = dis ? ' disabled' : ''
  s[6] += `\n  <${c[1]} id="${id}" label="${label}"${attr} />`
  s[7] += `\n  ${c[1]}#${id}(label="${label}"${attr})`
}

for (const [n, label, dis] of ex7Items) {
  const attr = dis ? ' disabled' : ''
  s[8] += `\n  <${c[1]} id="inlineCheckbox${n}" inline value="option${n}" label="${label}"${attr} />`
  s[9] += `\n  ${c[1]}#inlineCheckbox${n}(inline value="option${n}" label="${label}"${attr})`
}

for (const [id, color, label, chk] of outlinedItems) {
  const [bh, bp] = c[13](id, `{ color: '${color}', variant: 'outline' }`, label, chk ? '\n    checked' : '')
  s[10] += `\n${bh}`
  s[11] += `\n${bp}`
}

const ex = [
  [s[0].slice(1), s[1].slice(1), 0],
  [
    `  <${c[1]} id="flexCheckDefaultVModel" v-model="checked" label="${c[2]}" />\n  <div>${c[8]}: {{ checked }}</div>`,
    `  ${c[1]}#flexCheckDefaultVModel(v-model="checked" label="${c[2]}")\n  div ${c[8]}: {{ checked }}`,
    1
  ],
  [
    `${s[2].slice(1)}\n  <div>${c[10]}{{ checkedNames }}</div>`,
    `${s[3].slice(1)}\n  div ${c[10]}{{ checkedNames }}`,
    2
  ],
  [
    `  <${c[1]} id="flexCheckIndeterminate" label="${c[4]}" indeterminate />`,
    `  ${c[1]}#flexCheckIndeterminate(label="${c[4]}" indeterminate)`,
    0
  ],
  [s[4].slice(1), s[5].slice(1), 0],
  [s[6].slice(1), s[7].slice(1), 0],
  [s[8].slice(1), s[9].slice(1), 0],
  [
    `  <${c[1]} id="reverseCheckbox1" reverse value="option1" label="${c[11]}" />\n  <${c[1]}\n    id="reverseCheckbox2"\n    reverse\n    value="option2"\n    label="${c[12]}"\n    disabled\n  />`,
    `  ${c[1]}#reverseCheckbox1(reverse value="option1" label="${c[11]}")\n  ${c[1]}#reverseCheckbox2(\n    reverse\n    value="option2"\n    label="${c[12]}"\n    disabled\n  )`,
    0
  ],
  [
    `  <${c[1]} id="checkboxNoLabel" value="" aria-label="..." />`,
    `  ${c[1]}#checkboxNoLabel(value="" aria-label="...")`,
    0
  ],
  ...toggleCards.map(([id, label, chk, dis]) => [
    ...c[13](id, "{ color: 'primary' }", label, chk ? '\n    checked' : dis ? '\n    disabled' : ''),
    0
  ]),
  [s[10].slice(1), s[11].slice(1), 0]
].map(([h, p, i]) => [c[15](h, sc[i]), c[16](p, sc[i])])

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
    slots: [ { name: 'label', desc: '自訂標籤內容，取代 label prop；使用 button 時為 CButton 的內容。' } ]
  }
]
</script>
