<template>
  <h2 id="basic-example">Basic example</h2>
  <TestDocCard :code="ex[0][0]" :pug-code="ex[0][1]">
    <CAutocomplete
      cleaner
      highlight-options-on-search
      indicator
      :label="c[5]"
      :options="c[12]"
      :placeholder="c[9]"
      search="global"
      :search-no-results-label="c[10]"
      show-hints
      :text="c[11]"
      value="Bootstrap"
    />
  </TestDocCard>
  <TestDocCard :code="ex[1][0]" :pug-code="ex[1][1]">
    <CAutocomplete
      cleaner
      highlight-options-on-search
      indicator
      :label="c[5]"
      :options="options"
      :placeholder="c[9]"
      search="global"
      :search-no-results-label="c[10]"
      show-hints
      :text="c[11]"
      :value="1"
    />
  </TestDocCard>
  <h2 id="component-v-model-support">Component v-model support</h2>
  <TestDocCard :code="ex[2][0]" :pug-code="ex[2][1]">
    <CRow>
      <CCol v-for="item in vModelCols" :key="item.label" md="6">
        <CAutocomplete
          v-model="item.model.value"
          :label="item.label"
          :options="item.options"
          :placeholder="item.placeholder"
          :text="item.text"
        />
        <p class="mt-2">{{ item.prefix }}: {{ item.model.value || 'None' }}</p>
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="search-functionality">Search functionality</h2>
  <h3 id="default-search">Default search</h3>
  <TestDocCard :code="ex[3][0]" :pug-code="ex[3][1]">
    <CAutocomplete :options="c[12]" :placeholder="c[9]" />
  </TestDocCard>
  <h3 id="global-search">Global search</h3>
  <TestDocCard :code="ex[4][0]" :pug-code="ex[4][1]">
    <CAutocomplete :options="c[12]" :placeholder="c[9]" search="global" :text="c[14][0]" />
  </TestDocCard>
  <h2 id="restricted-selection">Restricted selection</h2>
  <TestDocCard :code="ex[5][0]" :pug-code="ex[5][1]">
    <CAutocomplete
      allow-only-defined-options
      :label="c[5]"
      :options="c[12]"
      :placeholder="c[14][1]"
      :text="c[14][2]"
    />
  </TestDocCard>
  <h2 id="blur-behavior">Blur behavior</h2>
  <h3 id="auto-selection-on-exact-match">Auto-selection on exact match</h3>
  <TestDocCard :code="ex[6][0]" :pug-code="ex[6][1]">
    <CAutocomplete :label="c[6]" :options="c[13]" :placeholder="c[14][3]" :text="c[14][4]" />
  </TestDocCard>
  <h3 id="strict-mode-behavior">Strict mode behavior</h3>
  <TestDocCard :code="ex[7][0]" :pug-code="ex[7][1]">
    <CAutocomplete
      allow-only-defined-options
      :label="c[6]"
      :options="c[13]"
      :placeholder="c[14][5]"
      :text="c[14][6]"
    />
  </TestDocCard>
  <h3 id="non-strict-mode-behavior-default">Non-strict mode behavior (default)</h3>
  <TestDocCard :code="ex[8][0]" :pug-code="ex[8][1]">
    <CAutocomplete
      v-model="selectedValue"
      :label="c[6]"
      :options="c[13]"
      :placeholder="c[14][7]"
      :text="c[14][8]"
      @change="handleChange"
    />
    <div v-if="customValue" class="mt-3">
      <strong>{{ c[14][9] }}</strong> {{ customValue }}
    </div>
  </TestDocCard>
  <h2 id="user-experience-enhancements">User experience enhancements</h2>
  <h3 id="show-hints">Show hints</h3>
  <TestDocCard :code="ex[9][0]" :pug-code="ex[9][1]">
    <CAutocomplete
      :label="c[5]"
      :options="c[12]"
      :placeholder="c[14][10]"
      show-hints
      :text="c[14][11]"
    />
  </TestDocCard>
  <h3 id="highlight-matching-text">Highlight matching text</h3>
  <TestDocCard :code="ex[10][0]" :pug-code="ex[10][1]">
    <CAutocomplete
      highlight-options-on-search
      :label="c[5]"
      :options="c[12]"
      :placeholder="c[14][12]"
      :text="c[14][13]"
    />
  </TestDocCard>
  <h2 id="validation-states">Validation states</h2>
  <TestDocCard :code="ex[11][0]" :pug-code="ex[11][1]">
    <CRow>
      <CCol v-for="item in validCols" :key="item.label" :md="6">
        <CAutocomplete
          v-bind="item.props"
          :label="item.label"
          :options="c[12]"
          :placeholder="item.placeholder"
        />
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="disabled-state">Disabled state</h2>
  <TestDocCard :code="ex[12][0]" :pug-code="ex[12][1]">
    <CAutocomplete
      disabled
      :label="c[5]"
      :options="c[12]"
      :placeholder="c[14][14]"
      value="Vue.js"
    />
  </TestDocCard>
  <h2 id="sizing">Sizing</h2>
  <TestDocCard :code="ex[13][0]" :pug-code="ex[13][1]">
    <CAutocomplete
      v-for="item in sizes"
      :key="item.placeholder"
      :options="c[12]"
      :placeholder="item.placeholder"
      :size="item.size"
    />
  </TestDocCard>
  <h2 id="cleaner-functionality">Cleaner functionality</h2>
  <TestDocCard :code="ex[14][0]" :pug-code="ex[14][1]">
    <CAutocomplete cleaner :options="c[12]" :placeholder="c[14][15]" />
  </TestDocCard>
  <h2 id="custom-templates">Custom templates</h2>
  <TestDocCard :code="ex[15][0]" :pug-code="ex[15][1]">
    <CRow>
      <CCol v-for="item in customCols" :key="item.label" md="6">
        <CAutocomplete
          :label="item.label"
          :options="item.options"
          :placeholder="item.placeholder"
          show-hints
        >
          <template #[item.slot]="{ option }">
            <div :class="item.cls">
              <CIcon :icon="flags[option[item.key]]" size="xl" class="me-3" />
              {{ option.label }}
            </div>
          </template>
        </CAutocomplete>
      </CCol>
    </CRow>
  </TestDocCard>
  <h2 id="external-data">External Data</h2>
  <h3 id="implementation-example">Implementation example</h3>
  <TestDocCard :code="ex[16][0]" :pug-code="ex[16][1]">
    <CAutocomplete
      cleaner
      highlight-options-on-search
      indicator
      :label="c[14][16]"
      :loading="loading"
      :options="users"
      :placeholder="c[14][17]"
      :search="{ external: true, global: true }"
      show-hints
      :text="c[14][18]"
      virtual-scroller
      @input="debouncedGetUsers"
      @show="getUsers"
    />
  </TestDocCard>
  <ApiTable :items="apiItems" />
</template>

<script setup>
import TestDocCard from '@/components/TestDocCard.vue'
import ApiTable from '@/components/ApiTable.vue'
import { ref } from 'vue'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import CAutocomplete from '@/coreui/components/CAutocomplete.vue'
import CRow from '@/coreui/components/CRow.vue'
import CCol from '@/coreui/components/CCol.vue'
import CIcon from '@/coreui/components/CIcon.vue'
import { useDebouncedCallback } from '@/coreui/composables/useDebouncedCallback.js'

const c = [
  'template',
  'CAutocomplete',
  'CRow',
  'CCol',
  'CIcon',
  'Framework',
  'Fruit',
  "['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js']",
  "['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']",
  'Search technologies...',
  'No results found',
  'Start typing to search option or provide value',
  ['Angular', 'Bootstrap', 'Next.js', 'React.js', 'Vue.js'],
  ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'],
  [
    'Click on component and start typing',
    'Only predefined options allowed...',
    "Try typing a custom value - it won't be selectable",
    'Type apple (lowercase) and click outside...',
    'The component will auto-select Apple when you blur with an exact match',
    'Try typing orange and blur...',
    'In strict mode, invalid values are cleared on blur',
    'Type any value and blur...',
    'Custom values are accepted when allowOnlyDefinedOptions is false',
    'Custom value entered:',
    'Type to see hints...',
    'Start typing to see preview hints',
    'Type to see highlighted matches...',
    'Search terms will be highlighted in the dropdown options',
    'Disabled autocomplete...',
    'With cleaner button...',
    'Users',
    'Search users...',
    'Please select your user.'
  ],
  (opt, val) =>
    `    cleaner\n    highlight-options-on-search\n    indicator\n    label="${c[5]}"\n    :options="${opt}"\n    placeholder="${c[9]}"\n    search="global"\n    search-no-results-label="${c[10]}"\n    show-hints\n    text="${c[11]}"\n    ${val}`,
  (attrs, ind = '  ') => `${ind}<${c[1]}\n${attrs}\n${ind}/>`,
  (attrs, ind = '  ') => `${ind}${c[1]}(\n${attrs}\n${ind})`,
  (attrs, i = 0) => [c[16](attrs), c[17](attrs), i],
  (head = '', body = '', pro = c[1], tail = '') =>
    `<script setup>\n${head}import { ${pro} } from '@coreui/vue-pro'${tail}${body ? `\n\n${body}` : ''}\n<\/script>`,
  (body, script) => `<${c[0]}>\n${body}\n</${c[0]}>\n\n${script}`,
  (body, script) => `<${c[0]} lang="pug">\n${body}\n</${c[0]}>\n\n${script}`
]

// example 2
const options = c[12].map((label, i) => ({ label, value: i + 1 }))

// example 3 & 16
const selectedFramework = ref('Vue.js')
const selectedCountry = ref('us')

const countries = [
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'us', label: 'United States' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' }
]

const vModelCols = [
  {
    model: selectedFramework,
    modelName: 'selectedFramework',
    label: 'Framework (v-model)',
    options: c[12],
    optName: 'frameworks',
    placeholder: 'Select framework...',
    text: 'Using v-model with string array',
    prefix: 'Selected'
  },
  {
    model: selectedCountry,
    modelName: 'selectedCountry',
    label: 'Country (v-model)',
    options: countries,
    optName: 'countries',
    placeholder: 'Select country...',
    text: 'Using v-model with object array',
    prefix: 'Selected value'
  }
]

// example 9
const selectedValue = ref(null)
const customValue = ref('')

const handleChange = (value) => {
  if (typeof value === 'string') {
    customValue.value = value
  }
}

// example 12
const validCols = [
  {
    props: { invalid: true, feedbackInvalid: 'Please select a valid option' },
    stateAttr: 'invalid\n        feedback-invalid="Please select a valid option"',
    label: 'Invalid state',
    placeholder: 'Invalid autocomplete...',
    extra: ''
  },
  {
    props: { valid: true, feedbackValid: 'Looks good!', value: 'Vue.js' },
    stateAttr: 'valid\n        feedback-valid="Looks good!"',
    label: 'Valid state',
    placeholder: 'Valid autocomplete...',
    extra: '\n        value="Vue.js"'
  }
]

// example 14
const sizes = [
  { placeholder: 'Small size...', size: 'sm' },
  { placeholder: 'Default size...' },
  { placeholder: 'Large size...', size: 'lg' }
]

// example 16
const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs
}

const cities = [
  {
    label: 'United States',
    code: 'us',
    options: [
      { value: 'au', label: 'Austin' },
      { value: 'ch', label: 'Chicago' },
      { value: 'la', label: 'Los Angeles' },
      { value: 'ny', label: 'New York' },
      { value: 'sa', label: 'San Jose' }
    ]
  },
  {
    label: 'United Kingdom',
    code: 'gb',
    options: [
      { value: 'li', label: 'Liverpool' },
      { value: 'lo', label: 'London' },
      { value: 'ma', label: 'Manchester' }
    ]
  }
]

const customCols = [
  {
    label: 'Country',
    options: countries,
    optName: 'countries',
    placeholder: 'Select country',
    slot: 'options',
    cls: 'd-flex',
    pugCls: 'div.d-flex',
    key: 'value',
    multilinePug: true
  },
  {
    label: 'City',
    options: cities,
    optName: 'cities',
    placeholder: 'Select city',
    slot: 'options-groups',
    cls: 'd-flex align-items-center',
    pugCls: 'div.d-flex.align-items-center',
    key: 'code',
    multilinePug: false
  }
]

// example 17
const loading = ref(false)
const users = ref([])

const getUsers = async (name = '') => {
  loading.value = true
  try {
    const response = await fetch(`https://apitest.coreui.io/demos/users?first_name=${name}`)
    const result = await response.json()

    users.value = result.records.map((record) => ({
      value: record.id,
      label: record.first_name
    }))
  } catch (error) {
    console.error('Error fetching users:', error)
    users.value = []
  } finally {
    loading.value = false
  }
}

const debouncedGetUsers = useDebouncedCallback((value) => {
  getUsers(value)
}, 300)

const s = Array(11).fill('')

for (const { label, value } of options) {
  s[0] += `\n  { label: '${label}', value: ${value} },`
}

for (const { value, label } of countries) {
  s[1] += `\n  { value: '${value}', label: '${label}' },`
}

for (const m of vModelCols) {
  const attrs = `        v-model="${m.modelName}"\n        label="${m.label}"\n        :options="${m.optName}"\n        placeholder="${m.placeholder}"\n        text="${m.text}"`
  const pText = `${m.prefix}: {{ ${m.modelName} || 'None' }}`
  s[2] += `\n    <${c[3]} md="6">\n${c[16](attrs, '      ')}\n      <p class="mt-2">${pText}</p>\n    </${c[3]}>`
  s[3] += `\n    ${c[3]}(md="6")\n${c[17](attrs, '      ')}\n      p.mt-2 ${pText}`
}

for (const v of validCols) {
  const attrs = `        ${v.stateAttr}\n        label="${v.label}"\n        :options="${c[7]}"\n        placeholder="${v.placeholder}"${v.extra}`
  s[4] += `\n    <${c[3]} :md="6">\n${c[16](attrs, '      ')}\n    </${c[3]}>`
  s[5] += `\n    ${c[3]}(:md="6")\n${c[17](attrs, '      ')}`
}

for (const { placeholder, size } of sizes) {
  const attrs = `    :options="${c[7]}"\n    placeholder="${placeholder}"${size ? `\n    size="${size}"` : ''}`
  s[6] += `\n${c[16](attrs)}`
  s[7] += `\n${c[17](attrs)}`
}

for (const col of customCols) {
  const hHead = `label="${col.label}" :options="${col.optName}" placeholder="${col.placeholder}" show-hints`
  const pHead = col.multilinePug
    ? `\n        label="${col.label}"\n        :options="${col.optName}"\n        placeholder="${col.placeholder}"\n        show-hints\n      `
    : hHead
  s[8] += `\n    <${c[3]} md="6">\n      <${c[1]} ${hHead}>\n        <${c[0]} #${col.slot}="{ option }">\n          <div class="${col.cls}">\n            <${c[4]} :icon="flags[option.${col.key}]" size="xl" class="me-3" />\n            {{ option.label }}\n          </div>\n        </${c[0]}>\n      </${c[1]}>\n    </${c[3]}>`
  s[9] += `\n    ${c[3]}(md="6")\n      ${c[1]}(${pHead})\n        ${c[0]}(#${col.slot}="{ option }")\n          ${col.pugCls}\n            ${c[4]}.me-3(:icon="flags[option.${col.key}]" size="xl")\n            |  {{ option.label }}`
}

for (const city of cities) {
  let opts = ''
  for (const o of city.options) {
    opts += `\n      { value: '${o.value}', label: '${o.label}' },`
  }
  s[10] += `\n  {\n    label: '${city.label}',\n    code: '${city.code}',\n    options: [${opts}\n    ],\n  },`
}

const rowColImport = `import { ${c[2]}, ${c[3]} } from '@coreui/vue'\n`
const refImport = `import { ref } from 'vue'\n`
const countriesCode = `const countries = [${s[1]}\n]`

const sc = [
  c[19](),
  c[19]('', `const options = [${s[0]}\n]`),
  c[19](
    `${refImport}${rowColImport}`,
    `const selectedFramework = ref('Vue.js')\nconst selectedCountry = ref('us')\n\nconst frameworks = ${c[7]}\n\n${countriesCode}`
  ),
  c[19](
    refImport,
    `const selectedValue = ref(null)\nconst customValue = ref('')\n\nconst handleChange = (value) => {\n  if (typeof value === 'string') {\n    customValue.value = value\n  }\n}`
  ),
  c[19](rowColImport),
  c[19](
    rowColImport,
    `const flags = {\n  de: cifDe,\n  es: cifEs,\n  gb: cifGb,\n  pl: cifPl,\n  us: cifUs,\n}\n\n${countriesCode}\n\nconst cities = [${s[10]}\n]`,
    c[1],
    `\nimport ${c[4]} from '@coreui/icons-vue'\nimport { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'`
  ),
  c[19](
    refImport,
    `const loading = ref(false)\nconst users = ref([])\n\nconst getUsers = async (name = '') => {\n  loading.value = true\n  try {\n    const response = await fetch(\`https://apitest.coreui.io/demos/users?first_name=\${name}\`)\n    const result = await response.json()\n\n    users.value = result.records.map((record) => ({\n      value: record.id,\n      label: record.first_name,\n    }))\n  } catch (error) {\n    console.error('Error fetching users:', error)\n    users.value = [] // Optionally handle an error state\n  } finally {\n    loading.value = false\n  }\n}\n\n// Using CoreUI's built-in debounced callback composable\nconst debouncedGetUsers = useDebouncedCallback((value) => {\n  getUsers(value)\n}, 300)`,
    `${c[1]}, useDebouncedCallback`
  )
]

const ex9Attrs = `    v-model="selectedValue"\n    label="${c[6]}"\n    :options="${c[8]}"\n    placeholder="${c[14][7]}"\n    text="${c[14][8]}"\n    @change="handleChange"`

const ex = [
  c[18](c[15](c[7], 'value="Bootstrap"')),
  [
    c[16](c[15]('options', ':value="1"')),
    `  ${c[1]}(cleaner highlight-options-on-search indicator label="${c[5]}" :options="options" placeholder="${c[9]}" search="global" search-no-results-label="${c[10]}" show-hints text="${c[11]}" :value="1")`,
    1
  ],
  [`  <${c[2]}>${s[2]}\n  </${c[2]}>`, `  ${c[2]}${s[3]}`, 2],
  c[18](`    :options="${c[7]}"\n    placeholder="${c[9]}"`),
  c[18](`    :options="${c[7]}"\n    placeholder="${c[9]}"\n    search="global"\n    text="${c[14][0]}"`),
  c[18](
    `    allow-only-defined-options\n    label="${c[5]}"\n    :options="${c[7]}"\n    placeholder="${c[14][1]}"\n    text="${c[14][2]}"`
  ),
  c[18](
    `    label="${c[6]}"\n    :options="${c[8]}"\n    placeholder="${c[14][3]}"\n    text="${c[14][4]}"`
  ),
  c[18](
    `    allow-only-defined-options\n    label="${c[6]}"\n    :options="${c[8]}"\n    placeholder="${c[14][5]}"\n    text="${c[14][6]}"`
  ),
  [
    `${c[16](ex9Attrs)}\n  <div v-if="customValue" class="mt-3">\n    <strong>${c[14][9]}</strong> {{ customValue }}\n  </div>`,
    `${c[17](ex9Attrs)}\n  div.mt-3(v-if="customValue")\n    strong ${c[14][9]}\n    |  {{ customValue }}`,
    3
  ],
  c[18](
    `    label="${c[5]}"\n    :options="${c[7]}"\n    placeholder="${c[14][10]}"\n    show-hints\n    text="${c[14][11]}"`
  ),
  c[18](
    `    highlight-options-on-search\n    label="${c[5]}"\n    :options="${c[7]}"\n    placeholder="${c[14][12]}"\n    text="${c[14][13]}"`
  ),
  [`  <${c[2]}>${s[4]}\n  </${c[2]}>`, `  ${c[2]}${s[5]}`, 4],
  c[18](
    `    disabled\n    label="${c[5]}"\n    :options="${c[7]}"\n    placeholder="${c[14][14]}"\n    value="Vue.js"`
  ),
  [s[6].slice(1), s[7].slice(1), 0],
  c[18](`    cleaner\n    :options="${c[7]}"\n    placeholder="${c[14][15]}"`),
  [`  <${c[2]}>${s[8]}\n  </${c[2]}>`, `  ${c[2]}${s[9]}`, 5],
  c[18](
    `    cleaner\n    highlight-options-on-search\n    indicator\n    label="${c[14][16]}"\n    :loading="loading"\n    :options="users"\n    placeholder="${c[14][17]}"\n    :search="{ external: true, global: true }"\n    show-hints\n    text="${c[14][18]}"\n    virtual-scroller\n    @input="debouncedGetUsers"\n    @show="getUsers"`,
    6
  )
].map(([h, p, i]) => [c[20](h, sc[i]), c[21](p, sc[i])])

// ---- API ----
const apiItems = [
  {
    name: c[1],
    note: '最外層是 CFormControlWrapper（inheritAttrs: false）且未綁定 $attrs，因此 class、style 等額外屬性不會套用到任何元素；元件只讀取 aria-describedby 並轉傳給 CFormControlWrapper 的 describedby。label、text、feedback 類 props 由 CFormControlWrapper 渲染在輸入框前後，輸入框本身（input）才是 combobox。',
    props: [
      { name: 'allowOnlyDefinedOptions', type: 'boolean', default: 'false', desc: '只允許已定義的選項：輸入框失焦時若文字沒有恰好對應到單一（不分大小寫、未停用）的選項就清空並觸發 change(null)／update:modelValue(null)；按 Enter 時找不到選項也不會把輸入文字當成值；modelValue／value 為不在選項內的字串時不會被採用。' },
      { name: 'ariaCleanerLabel', type: 'string', default: "'Clear selection'", desc: '清除按鈕（cleaner）的 aria-label。' },
      { name: 'ariaIndicatorLabel', type: 'string', default: "'Toggle visibility of options menu'", desc: '展開／收合指示按鈕（indicator）的 aria-label。' },
      { name: 'cleaner', type: 'boolean', default: 'false', desc: '在輸入框右側顯示清除按鈕；只有「已選取選項」且未 disabled、未 readOnly 時才會出現，點擊後清空輸入並觸發 change(null)／update:modelValue(null)。' },
      { name: 'clearSearchOnSelect', type: 'boolean', default: 'true', desc: '選取選項後是否清空搜尋字串（會觸發一次 input 事件，值為空字串）；設為 false 時搜尋字串保留，選單的過濾結果不會重置。' },
      { name: 'container', type: 'string | HTMLElement', default: "'body'", desc: 'teleport 為 true 時，選單搬移到的目標（選擇器字串或元素）；teleport 為 false 時無作用。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用輸入框與選單：無法輸入、不會開啟選單、不顯示清除按鈕。' },
      { name: 'feedback', type: 'string', desc: '一般回饋文字；只有在 valid 或 invalid 為 true 時才會顯示（由 CFormControlWrapper 渲染）。' },
      { name: 'feedbackInvalid', type: 'string', desc: '無效狀態的回饋文字；有值就會顯示（不需要搭配 invalid 才渲染，樣式為無效）。' },
      { name: 'feedbackValid', type: 'string', desc: '有效狀態的回饋文字；有值就會顯示（不需要搭配 valid 才渲染，樣式為有效）。' },
      { name: 'highlightOptionsOnSearch', type: 'boolean', default: 'false', desc: '選項中符合搜尋字串的部分以 <strong> 標示（以 innerHTML 渲染，文字已轉義）。啟用時選項內容由內建高亮取代，同時提供 options 具名 slot 的話該選項會是空的（程式碼在啟用時不渲染 slot）；options-groups slot 不受影響。' },
      { name: 'id', type: 'string', desc: '輸入框的 id，同時用於 label 的 for 與 aria 關聯；未提供時使用 useId() 產生（只在元件建立時取一次，之後改變不會更新）。' },
      { name: 'indicator', type: 'boolean', default: 'false', desc: '在輸入框右側顯示展開／收合按鈕；在沒有可用選項（過濾後為空且未設定 searchNoResultsLabel、也不是 external 搜尋）時按鈕會停用。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '套用無效樣式（is-invalid），並傳給 CFormControlWrapper 以顯示 feedback／feedbackInvalid。' },
      { name: 'label', type: 'string', desc: '輸入框上方的標籤文字，for 指向輸入框 id。' },
      { name: 'loading', type: 'boolean', default: 'false', desc: '在選項清單上覆蓋載入中遮罩（CElementCover），常搭配 search="external" 非同步載入。' },
      { name: 'name', type: 'string', desc: '輸入框的 name 屬性（注意送出的是輸入框目前顯示的文字，不是選項的 value）。' },
      { name: 'options', type: '(string | { label: string, value?: string | number, disabled?: boolean, selected?: boolean } | { label: string, options: Option[], disabled?: boolean })[]', required: true, desc: '選項清單。字串選項同時是標籤與值；物件選項以 label 顯示、value 作為 v-model 的值，disabled 為 true 時無法選取，selected 為 true 時在沒有 modelValue／value 時作為初始選取；含 options 陣列的物件為群組（label 為群組標題，disabled 會傳遞給底下所有選項）。搜尋只比對 label（不分大小寫、包含即符合）。' },
      { name: 'optionsMaxHeight', type: 'number | string', default: "'auto'", desc: '選項清單的最大高度，直接設定為 style max-height 並使清單可捲動（overflow: scroll）；為 \'auto\' 時不限制。使用字串並帶單位（如 \'200px\'）最保險。' },
      { name: 'placeholder', type: 'string', desc: '輸入框的 placeholder。' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: '輸入框唯讀：不會開啟選單、無法選取選項、不顯示清除按鈕。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '輸入框的 required 屬性。' },
      { name: 'resetSelectionOnOptionsChange', type: 'boolean', default: 'false', desc: 'options 的參考變動時重設選取：清空輸入、觸發 change(null) 與 update:modelValue(null)。' },
      { name: 'search', type: "'external' | 'global' | { external?: boolean, global?: boolean }", desc: "搜尋模式。'external'（或 external: true）不在元件內過濾 options，改由外部依 input 事件更新 options，且即使目前沒有選項也可展開選單；'global'（或 global: true）在頁面上按下字元、Backspace、Delete 時自動聚焦輸入框。未設定時只做內建過濾。" },
      { name: 'searchNoResultsLabel', type: 'boolean | string', default: 'false', desc: '搜尋無結果時顯示的文字；維持 false 時無結果會直接關閉選單並不顯示任何提示。' },
      { name: 'showHints', type: 'boolean', default: 'false', desc: '輸入時在輸入框後方以灰字顯示第一個「以搜尋字串開頭」且未停用的選項補全提示；按 Tab 會選取該提示並關閉選單。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '元件尺寸，套用 autocomplete-{size} 樣式。' },
      { name: 'teleport', type: 'boolean', default: 'false', desc: '把選單 teleport 到 container 指定的位置，選單最小寬度會設為輸入群組寬度；適合避免被父層 overflow 裁切。' },
      { name: 'text', type: 'string', desc: '輸入框下方的說明文字。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息改用浮動提示（tooltip）樣式顯示。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '套用有效樣式（is-valid），並傳給 CFormControlWrapper 以顯示 feedback。' },
      { name: 'value', type: 'string | number', desc: '非 v-model 的初始／受控值，作用同 modelValue（modelValue 為 null／undefined 時才採用）：先以選項的 value 比對，找不到再以 label 比對（不分大小寫）；仍找不到且未設定 allowOnlyDefinedOptions 時把字串直接當輸入內容。prop 變動時會重新同步，選取結果會觸發 change，但不會有 update:value。' },
      { name: 'virtualScroller', type: 'boolean', default: 'false', desc: '選單開啟且有選項時改用 CVirtualScroller 渲染清單，適合大量選項。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '控制選單顯示；prop 由 false 變 true 會嘗試開啟、變 false 會關閉（開啟仍受 disabled、readOnly 與是否有可顯示選項限制）。非 v-model，使用者操作造成的開關需監聽 show／hide 事件。' },
      { name: 'visibleItems', type: 'number', default: '10', desc: '啟用 virtualScroller 時，清單同時可見的選項數量。' }
    ],
    models: [
      { name: 'v-model', prop: 'modelValue', event: 'update:modelValue', desc: '目前選取的值（類型為 string | number）：選取物件選項時為其 value，字串選項時為該字串，輸入自訂文字並按 Enter 時為輸入的字串，清除或重設時為 null。傳入時的比對規則同 value prop。' }
    ],
    events: [
      { name: 'change', args: '(option: string | { label: string, value?: string | number, disabled?: boolean } | null)', desc: '選取結果改變時觸發：選取選項時為整個選項（字串或選項物件）；已有選取後再次輸入、按 Backspace／Delete、清除或重設時為 null；輸入框失焦且文字沒有對應到唯一選項（且未設定 allowOnlyDefinedOptions）時為輸入的字串。' },
      { name: 'input', args: '(value: string)', desc: '搜尋字串變動時觸發（使用者輸入，以及 clearSearchOnSelect 在選取後清空時的空字串）；搭配 search="external" 取得關鍵字以載入資料。' },
      { name: 'show', desc: '選單展開時觸發。' },
      { name: 'hide', desc: '選單關閉時觸發（包含選取、按 Esc、點擊元件外部、失焦自動選取等情況）。' }
    ],
    slots: [
      { name: 'options', desc: 'Scoped slot，slot props：{ option }（option 為該選項字串或選項物件），自訂單一選項的內容；highlightOptionsOnSearch 為 true 時此 slot 不會渲染。' },
      { name: 'options-groups', desc: 'Scoped slot，slot props：{ option }（option 為群組物件，含 label 與 options），自訂群組標題的內容。' }
    ]
  }
]
</script>
