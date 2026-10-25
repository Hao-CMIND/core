/**
 * 自動完成輸入組件文檔與實體驗證頁面 (AutocompletePage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useRef, useState } from 'react'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CAutocomplete } from '@/coreui/components/CAutocomplete.jsx'
import { CRow } from '@/coreui/components/CRow.jsx'
import { CCol } from '@/coreui/components/CCol.jsx'

const CIcon = ({ icon, className = '', size }) => {
  const [rawBox, svgContent] = Array.isArray(icon) ? icon : ['0 0 64 64', icon || '']
  const viewBox = rawBox && String(rawBox).trim().split(/\s+/).length === 2 ? '0 0 ' + String(rawBox).trim() : rawBox
  return (
    <svg
      className={`icon${size ? ` icon-${size}` : ''}${className ? ` ${className}` : ''}`}
      viewBox={viewBox}
      dangerouslySetInnerHTML={{ __html: svgContent }}
      role="img"
    />
  )
}

const c = [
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
    `    cleaner\n    highlightOptionsOnSearch\n    indicator\n    label="${c[4]}"\n    options={${opt}}\n    placeholder="${c[8]}"\n    search="global"\n    searchNoResultsLabel="${c[9]}"\n    showHints\n    text="${c[10]}"\n    ${val}`,
  (attrs, ind = '    ') => `${ind}<${c[0]}\n${attrs}\n${ind}/>`,
  (attrs, ind = '    ') => `${ind}${c[0]}(\n${attrs}\n${ind})`,
  (attrs, i = 0, stateDecl = '') => [c[15](attrs), c[16](attrs), i, stateDecl],
  (list, hook = false, pkg = '@coreui/react-pro') => {
    const hookImport = hook ? ', { useState }' : ''
    return `import React${hookImport} from 'react'\nimport { ${list.join(', ')} } from '${pkg}'`
  },
  (body, script, isFragment = false, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const Example = () => {\n  ${stateDecl}\n\n  return (\n    <>\n${body}\n    </>\n  )\n}`
    }
    return isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`
  },
  (body, script, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const Example = () => {\n  ${stateDecl}\n\n  return pug\`\n${body}\n  \`\n}`
    }
    return `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
  }
]

const options = c[11].map((label, i) => ({ label, value: i + 1 }))

const countries = [
  { value: 'pl', label: 'Poland' },
  { value: 'de', label: 'Germany' },
  { value: 'us', label: 'United States' },
  { value: 'es', label: 'Spain' },
  { value: 'gb', label: 'United Kingdom' }
]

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

const validCols = [
  {
    props: { invalid: true, feedbackInvalid: 'Please select a valid option' },
    stateAttr: 'invalid\n        feedbackInvalid="Please select a valid option"',
    label: 'Invalid state',
    placeholder: 'Invalid autocomplete...',
    extra: ''
  },
  {
    props: { valid: true, feedbackValid: 'Looks good!', value: 'Vue.js' },
    stateAttr: 'valid\n        feedbackValid="Looks good!"',
    label: 'Valid state',
    placeholder: 'Valid autocomplete...',
    extra: '\n        value="Vue.js"'
  }
]

const sizes = [
  { placeholder: 'Small size...', size: 'sm' },
  { placeholder: 'Default size...' },
  { placeholder: 'Large size...', size: 'lg' }
]

const customCols = [
  {
    label: 'Country',
    options: countries,
    optName: 'countries',
    placeholder: 'Select country',
    slot: 'optionsTemplate',
    cls: 'd-flex',
    key: 'value'
  },
  {
    label: 'City',
    options: cities,
    optName: 'cities',
    placeholder: 'Select city',
    slot: 'optionsGroupsTemplate',
    cls: 'd-flex align-items-center',
    key: 'code'
  }
]

const s = Array(11).fill('')

for (const { label, value } of options) {
  s[0] += `\n  { label: '${label}', value: ${value} },`
}

for (const { value, label } of countries) {
  s[1] += `\n  { value: '${value}', label: '${label}' },`
}

for (const v of validCols) {
  const attrs = `        ${v.stateAttr}\n        label="${v.label}"\n        options={${c[6]}}\n        placeholder="${v.placeholder}"${v.extra}`
  const pAttrs = `        ${v.stateAttr.replaceAll('\n        ', ', ')}, label="${v.label}", options=${c[6]}, placeholder="${v.placeholder}"${v.extra.replace('\n        ', ', ')}`
  s[4] += `\n    <${c[2]} md={6}>\n${c[15](attrs, '      ')}\n    </${c[2]}>`
  s[5] += `\n    ${c[2]}(md=6)\n${c[16](pAttrs, '      ')}`
}

for (const { placeholder, size } of sizes) {
  const attrs = `      options={${c[6]}}\n      placeholder="${placeholder}"${size ? `\n      size="${size}"` : ''}`
  const pAttrs = `options=${c[6]}, placeholder="${placeholder}"${size ? `, size="${size}"` : ''}`
  s[6] += `\n${c[15](attrs)}`
  s[7] += `\n    ${c[0]}(${pAttrs})`
}

for (const col of customCols) {
  const hHead = `label="${col.label}"\n        options={${col.optName}}\n        placeholder="${col.placeholder}"\n        showHints\n        ${col.slot}={(option) => (\n          <div className="${col.cls}">\n            <${c[3]} className="me-3" icon={flags[option.${col.key}]} size="xl" />\n            {option.label}\n          </div>\n        )}`
  const pHead = `label="${col.label}", options=${col.optName}, placeholder="${col.placeholder}", showHints, ${col.slot}=(option) => (\n        div.${col.cls.replaceAll(' ', '.')}\n          ${c[3]}.me-3(icon=flags[option.${col.key}], size="xl")\n          |  #{option.label}\n      )`
  s[8] += `\n    <${c[2]} md={6}>\n      <${c[0]}\n        ${hHead}\n      />\n    </${c[2]}>`
  s[9] += `\n    ${c[2]}(md=6)\n      ${c[0]}(\n        ${pHead}\n      )`
}

for (const city of cities) {
  let opts = ''
  for (const o of city.options) {
    opts += `\n      { value: '${o.value}', label: '${o.label}' },`
  }
  s[10] += `\n  {\n    label: '${city.label}',\n    code: '${city.code}',\n    options: [${opts}\n    ],\n  },`
}

const rowColImport = `import { ${c[1]}, ${c[2]} } from '@coreui/react'\n`
const countriesCode = `const countries = [${s[1]}\n]`

const sc = [
  c[18]([c[0]]),
  `${c[18]([c[0]])}\n\nconst options = [${s[0]}\n]`,
  `${c[18]([c[0]], true)}\n${rowColImport}\nconst frameworks = ${c[6]}\n\n${countriesCode}`,
  c[18]([c[0]], true),
  `${c[18]([c[0]])}\n${rowColImport}`,
  `${c[18]([c[0]])}\n${rowColImport}\nimport CIcon from '@coreui/icons-react'\nimport { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'\n\nconst flags = {\n  de: cifDe,\n  es: cifEs,\n  gb: cifGb,\n  pl: cifPl,\n  us: cifUs,\n}\n\n${countriesCode}\n\nconst cities = [${s[10]}\n]`,
  c[18]([c[0]], true)
]

const ex9Attrs = `    label="${c[5]}"\n    options={${c[7]}}\n    placeholder="${c[13][7]}"\n    text="${c[13][8]}"\n    value={selectedValue}\n    onChange={(val) => {\n      setSelectedValue(val)\n      if (typeof val === 'string') setCustomValue(val)\n    }}`
const ex9PugAttrs = `    label="${c[5]}",\n    options=${c[7]},\n    placeholder="${c[13][7]}",\n    text="${c[13][8]}",\n    value=selectedValue,\n    onChange=(val) => {\n      setSelectedValue(val)\n      if (typeof val === 'string') setCustomValue(val)\n    }`

const ex = [
  c[17](c[14](c[6], 'value="Bootstrap"')),
  [
    c[15](c[14]('options', 'value={1}')),
    `    ${c[0]}(
      cleaner,
      highlightOptionsOnSearch,
      indicator,
      label="${c[4]}",
      options=options,
      placeholder="${c[8]}",
      search="global",
      searchNoResultsLabel="${c[9]}",
      showHints,
      text="${c[10]}",
      value=1
    )`,
    1,
    ''
  ],
  [
    `    <${c[1]}>
      <${c[2]} md={6}>
        <${c[0]}
          label="Framework (Controlled)"
          options={frameworks}
          placeholder="Select framework..."
          text="Using value and onChange with string array"
          value={selectedFramework}
          onChange={(val) => setSelectedFramework(typeof val === 'object' && val ? val.label : val)}
        />
        <p className="mt-2">Selected: {selectedFramework || 'None'}</p>
      </${c[2]}>
      <${c[2]} md={6}>
        <${c[0]}
          label="Country (Controlled)"
          options={countries}
          placeholder="Select country..."
          text="Using value and onChange with object array"
          value={selectedCountry}
          onChange={(val) => setSelectedCountry(typeof val === 'object' && val ? val.value : val)}
        />
        <p className="mt-2">Selected value: {selectedCountry || 'None'}</p>
      </${c[2]}>
    </${c[1]}>`,
    `    ${c[1]}
      ${c[2]}(md=6)
        ${c[0]}(
          label="Framework (Controlled)",
          options=frameworks,
          placeholder="Select framework...",
          text="Using value and onChange with string array",
          value=selectedFramework,
          onChange=(val) => setSelectedFramework(typeof val === 'object' && val ? val.label : val)
        )
        p.mt-2 Selected: #{selectedFramework || 'None'}
      ${c[2]}(md=6)
        ${c[0]}(
          label="Country (Controlled)",
          options=countries,
          placeholder="Select country...",
          text="Using value and onChange with object array",
          value=selectedCountry,
          onChange=(val) => setSelectedCountry(typeof val === 'object' && val ? val.value : val)
        )
        p.mt-2 Selected value: #{selectedCountry || 'None'}`,
    2,
    'const [selectedFramework, setSelectedFramework] = useState(\'Vue.js\')\n  const [selectedCountry, setSelectedCountry] = useState(\'us\')'
  ],
  c[17](`    options={${c[6]}}\n    placeholder="${c[8]}"`),
  c[17](`    options={${c[6]}}\n    placeholder="${c[8]}"\n    search="global"\n    text="${c[13][0]}"`),
  c[17](
    `    allowOnlyDefinedOptions\n    label="${c[4]}"\n    options={${c[6]}}\n    placeholder="${c[13][1]}"\n    text="${c[13][2]}"`
  ),
  c[17](
    `    label="${c[5]}"\n    options={${c[7]}}\n    placeholder="${c[13][3]}"\n    text="${c[13][4]}"`
  ),
  c[17](
    `    allowOnlyDefinedOptions\n    label="${c[5]}"\n    options={${c[7]}}\n    placeholder="${c[13][5]}"\n    text="${c[13][6]}"`
  ),
  [
    `${c[15](ex9Attrs)}\n    {customValue && (\n      <div className="mt-3">\n        <strong>${c[13][9]}</strong> {customValue}\n      </div>\n    )}`,
    `${c[16](ex9PugAttrs)}\n    if customValue\n      div.mt-3\n        strong ${c[13][9]}\n        |  #{customValue}`,
    3,
    'const [selectedValue, setSelectedValue] = useState(null)\n  const [customValue, setCustomValue] = useState(\'\')'
  ],
  c[17](
    `    label="${c[4]}"\n    options={${c[6]}}\n    placeholder="${c[13][10]}"\n    showHints\n    text="${c[13][11]}"`
  ),
  c[17](
    `    highlightOptionsOnSearch\n    label="${c[4]}"\n    options={${c[6]}}\n    placeholder="${c[13][12]}"\n    text="${c[13][13]}"`
  ),
  [`    <${c[1]}>${s[4]}\n    </${c[1]}>`, `    ${c[1]}${s[5]}`, 4, ''],
  c[17](
    `    disabled\n    label="${c[4]}"\n    options={${c[6]}}\n    placeholder="${c[13][14]}"\n    value="Vue.js"`
  ),
  [s[6].slice(1), s[7].slice(1), 0, ''],
  c[17](`    cleaner\n    options={${c[6]}}\n    placeholder="${c[13][15]}"`),
  [`    <${c[1]}>${s[8]}\n    </${c[1]}>`, `    ${c[1]}${s[9]}`, 5, ''],
  c[17](
    `    cleaner\n    highlightOptionsOnSearch\n    indicator\n    label="${c[13][16]}"\n    loading={loading}\n    options={users}\n    placeholder="${c[13][17]}"\n    search={{ external: true, global: true }}\n    showHints\n    text="${c[13][18]}"\n    virtualScroller\n    onInput={(val) => debouncedGetUsers(val)}\n    onShow={() => getUsers()}`,
    6,
    'const [loading, setLoading] = useState(false)\n  const [users, setUsers] = useState([])\n  const getUsers = async (name = \'\') => {\n    setLoading(true)\n    try {\n      const res = await fetch(`https://apitest.coreui.io/demos/users?first_name=${name}`)\n      const data = await res.json()\n      setUsers(data.records.map((r) => ({ value: r.id, label: r.first_name })))\n    } catch {\n      setUsers([])\n    } finally {\n      setLoading(false)\n    }\n  }'
  )
].map(([h, p, i, stateDecl]) => [c[19](h, sc[i], false, stateDecl), c[20](p, sc[i], stateDecl)])

const apiItems = [
  {
    name: c[0],
    note: '外層為 CFormControlWrapper，支援 label、text、feedback 等屬性。選取結果透過 onChange 事件接收。',
    props: [
      { name: 'allowOnlyDefinedOptions', type: 'boolean', default: 'false', desc: '只允許選取已定義的選項，失焦時未吻合選項會清空。' },
      { name: 'ariaCleanerLabel', type: 'string', default: "'Clear selection'", desc: '清除按鈕的 aria-label。' },
      { name: 'ariaIndicatorLabel', type: 'string', default: "'Toggle visibility of options menu'", desc: '下拉指示按鈕的 aria-label。' },
      { name: 'cleaner', type: 'boolean', default: 'false', desc: '在輸入框右側顯示清除按鈕。' },
      { name: 'clearSearchOnSelect', type: 'boolean', default: 'true', desc: '選取選項後是否清空搜尋文字。' },
      { name: 'container', type: 'string | HTMLElement', default: "'body'", desc: 'portal 為 true 時懸浮選單掛載的容器。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用組件。' },
      { name: 'feedback', type: 'string', desc: '通用回饋文字。' },
      { name: 'feedbackInvalid', type: 'string', desc: '無效狀態的回饋文字。' },
      { name: 'feedbackValid', type: 'string', desc: '有效狀態的回饋文字。' },
      { name: 'highlightOptionsOnSearch', type: 'boolean', default: 'false', desc: '選項中符合搜尋字串的部分以粗體高亮顯示。' },
      { name: 'id', type: 'string', desc: '輸入框 id。' },
      { name: 'indicator', type: 'boolean', default: 'true', desc: '是否顯示右側下拉展開指示按鈕。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '套用無效樣式（is-invalid）。' },
      { name: 'label', type: 'string', desc: '組件上方標籤文字。' },
      { name: 'loading', type: 'boolean', default: 'false', desc: '是否顯示載入中遮罩。' },
      { name: 'name', type: 'string', desc: '原生 input 的 name 屬性。' },
      { name: 'options', type: 'Option[]', default: '[]', desc: '選項清單（字串或物件陣列）。' },
      { name: 'optionsGroupsTemplate', type: '(group: OptionGroup) => React.ReactNode', desc: '自訂群組標題渲染函式。' },
      { name: 'optionsMaxHeight', type: 'number | string', default: "'auto'", desc: '清單最大高度。' },
      { name: 'optionsTemplate', type: '(option: Option) => React.ReactNode', desc: '自訂單一選項渲染函式。' },
      { name: 'placeholder', type: 'string', desc: '輸入框提示文字。' },
      { name: 'portal', type: 'boolean', default: 'false', desc: '是否透過 portal 傳送至外部容器。' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: '設為唯讀。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '設為必填。' },
      { name: 'resetSelectionOnOptionsChange', type: 'boolean', default: 'false', desc: 'options 變更時重設選取狀態。' },
      { name: 'search', type: "boolean | 'external' | 'global' | object", default: "'global'", desc: '搜尋模式。' },
      { name: 'searchNoResultsLabel', type: 'string', default: "'No results found'", desc: '無符合結果時的提示文字。' },
      { name: 'showHints', type: 'boolean', default: 'true', desc: '是否在輸入框後方顯示灰色自動補全提示文字。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '組件尺寸。' },
      { name: 'text', type: 'string', desc: '組件下方的輔助說明文字。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息是否改用 tooltip 樣式。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '套用有效樣式（is-valid）。' },
      { name: 'value', type: 'string | number', desc: '受控輸入值。' },
      { name: 'virtualScroller', type: 'boolean', default: 'false', desc: '是否啟用虛擬滾動提升效能。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '控制選單是否展開。' },
      { name: 'visibleItems', type: 'number', default: '10', desc: '虛擬滾動同時可見選項數。' }
    ],
    events: [
      { name: 'onChange', args: '(option: Option | string | null)', desc: '選取選項或值變更時觸發。' },
      { name: 'onFilterChange', args: '(query: string)', desc: '過濾關鍵字變動時觸發。' },
      { name: 'onHide', args: '()', desc: '選單收合時觸發。' },
      { name: 'onInput', args: '(event: React.ChangeEvent<HTMLInputElement>)', desc: '使用者輸入時觸發。' },
      { name: 'onShow', args: '()', desc: '選單展開時觸發。' }
    ]
  }
]

export function AutocompletePage() {
  const [selectedFramework, setSelectedFramework] = useState('Vue.js')
  const [selectedCountry, setSelectedCountry] = useState('us')
  const [selectedValue, setSelectedValue] = useState(null)
  const [customValue, setCustomValue] = useState('')
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState([])
  const timeoutRef = useRef(null)

  const getUsers = async (name = '') => {
    setLoading(true)
    try {
      const response = await fetch(`https://apitest.coreui.io/demos/users?first_name=${name}`)
      const result = await response.json()
      setUsers(
        result.records.map((record) => ({
          value: record.id,
          label: record.first_name
        }))
      )
    } catch {
      setUsers([])
    } finally {
      setLoading(false)
    }
  }

  const debouncedGetUsers = (value) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => getUsers(value), 300)
  }

  return (
    <>
      <h2 id="basic-example">Basic example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CAutocomplete
          cleaner
          highlightOptionsOnSearch
          indicator
          label={c[4]}
          options={c[11]}
          placeholder={c[8]}
          search="global"
          searchNoResultsLabel={c[9]}
          showHints
          text={c[10]}
          value="Bootstrap"
        />
      </TestDocCard>

      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CAutocomplete
          cleaner
          highlightOptionsOnSearch
          indicator
          label={c[4]}
          options={options}
          placeholder={c[8]}
          search="global"
          searchNoResultsLabel={c[9]}
          showHints
          text={c[10]}
          value={1}
        />
      </TestDocCard>

      <h2 id="component-v-model-support">Component v-model support</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CRow>
          <CCol md={6}>
            <CAutocomplete
              label="Framework (Controlled)"
              options={c[11]}
              placeholder="Select framework..."
              text="Using value and onChange with string array"
              value={selectedFramework}
              onChange={(val) => setSelectedFramework(typeof val === 'object' && val ? val.label : val)}
            />
            <p className="mt-2">Selected: {selectedFramework || 'None'}</p>
          </CCol>
          <CCol md={6}>
            <CAutocomplete
              label="Country (Controlled)"
              options={countries}
              placeholder="Select country..."
              text="Using value and onChange with object array"
              value={selectedCountry}
              onChange={(val) => setSelectedCountry(typeof val === 'object' && val ? val.value : val)}
            />
            <p className="mt-2">Selected value: {selectedCountry || 'None'}</p>
          </CCol>
        </CRow>
      </TestDocCard>

      <h2 id="search-functionality">Search functionality</h2>
      <h3 id="default-search">Default search</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CAutocomplete options={c[11]} placeholder={c[8]} />
      </TestDocCard>

      <h3 id="global-search">Global search</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CAutocomplete options={c[11]} placeholder={c[8]} search="global" text={c[13][0]} />
      </TestDocCard>

      <h2 id="restricted-selection">Restricted selection</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CAutocomplete
          allowOnlyDefinedOptions
          label={c[4]}
          options={c[11]}
          placeholder={c[13][1]}
          text={c[13][2]}
        />
      </TestDocCard>

      <h2 id="blur-behavior">Blur behavior</h2>
      <h3 id="auto-selection-on-exact-match">Auto-selection on exact match</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CAutocomplete label={c[5]} options={c[12]} placeholder={c[13][3]} text={c[13][4]} />
      </TestDocCard>

      <h3 id="strict-mode-behavior">Strict mode behavior</h3>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CAutocomplete
          allowOnlyDefinedOptions
          label={c[5]}
          options={c[12]}
          placeholder={c[13][5]}
          text={c[13][6]}
        />
      </TestDocCard>

      <h3 id="non-strict-mode-behavior-default">Non-strict mode behavior (default)</h3>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CAutocomplete
          label={c[5]}
          options={c[12]}
          placeholder={c[13][7]}
          text={c[13][8]}
          value={selectedValue}
          onChange={(val) => {
            const v = typeof val === 'object' && val ? val.value : val
            setSelectedValue(v)
            if (typeof v === 'string') setCustomValue(v)
          }}
        />
        {customValue && (
          <div className="mt-3">
            <strong>{c[13][9]}</strong> {customValue}
          </div>
        )}
      </TestDocCard>

      <h2 id="user-experience-enhancements">User experience enhancements</h2>
      <h3 id="show-hints">Show hints</h3>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CAutocomplete
          label={c[4]}
          options={c[11]}
          placeholder={c[13][10]}
          showHints
          text={c[13][11]}
        />
      </TestDocCard>

      <h3 id="highlight-matching-text">Highlight matching text</h3>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <CAutocomplete
          highlightOptionsOnSearch
          label={c[4]}
          options={c[11]}
          placeholder={c[13][12]}
          text={c[13][13]}
        />
      </TestDocCard>

      <h2 id="validation-states">Validation states</h2>
      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <CRow>
          {validCols.map((item) => (
            <CCol key={item.label} md={6}>
              <CAutocomplete
                {...item.props}
                label={item.label}
                options={c[11]}
                placeholder={item.placeholder}
              />
            </CCol>
          ))}
        </CRow>
      </TestDocCard>

      <h2 id="disabled-state">Disabled state</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        <CAutocomplete
          disabled
          label={c[4]}
          options={c[11]}
          placeholder={c[13][14]}
          value="Vue.js"
        />
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        {sizes.map((item) => (
          <CAutocomplete
            key={item.placeholder}
            options={c[11]}
            placeholder={item.placeholder}
            size={item.size}
          />
        ))}
      </TestDocCard>

      <h2 id="cleaner-functionality">Cleaner functionality</h2>
      <TestDocCard code={ex[14][0]} jsxCode={ex[14][0]} pugCode={ex[14][1]}>
        <CAutocomplete cleaner options={c[11]} placeholder={c[13][15]} />
      </TestDocCard>

      <h2 id="custom-templates">Custom templates</h2>
      <TestDocCard code={ex[15][0]} jsxCode={ex[15][0]} pugCode={ex[15][1]}>
        <CRow>
          <CCol md={6}>
            <CAutocomplete
              label="Country"
              options={countries}
              placeholder="Select country"
              showHints
              optionsTemplate={(option) => (
                <div className="d-flex">
                  <CIcon icon={flags[option.value]} size="xl" className="me-3" />
                  {option.label}
                </div>
              )}
            />
          </CCol>
          <CCol md={6}>
            <CAutocomplete
              label="City"
              options={cities}
              placeholder="Select city"
              showHints
              optionsGroupsTemplate={(option) => (
                <div className="d-flex align-items-center">
                  <CIcon icon={flags[option.code]} size="xl" className="me-3" />
                  {option.label}
                </div>
              )}
            />
          </CCol>
        </CRow>
      </TestDocCard>

      <h2 id="external-data">External Data</h2>
      <h3 id="implementation-example">Implementation example</h3>
      <TestDocCard code={ex[16][0]} jsxCode={ex[16][0]} pugCode={ex[16][1]}>
        <CAutocomplete
          cleaner
          highlightOptionsOnSearch
          indicator
          label={c[13][16]}
          loading={loading}
          options={users}
          placeholder={c[13][17]}
          search={{ external: true, global: true }}
          showHints
          text={c[13][18]}
          virtualScroller
          onInput={(val) => debouncedGetUsers(val)}
          onShow={() => getUsers()}
        />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default AutocompletePage
