/**
 * 多選下拉組件文檔與實體驗證頁面 (MultiSelectPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CMultiSelect } from '@/coreui/components/CMultiSelect.jsx'
import { CAlert } from '@/coreui/components/CAlert.jsx'
import { CButton } from '@/coreui/components/CButton.jsx'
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
  'CMultiSelect',
  'CAlert',
  'CButton',
  'CRow',
  'CCol',
  'CIcon',
  'Framework',
  'Please select your framework.',
  'global',
  'You can select up to 3 options.',
  'Select frameworks',
  'Select country',
  'Select city',
  'Users',
  'Please select your user.',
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

const labels = ['Angular', 'Bootstrap', 'React.js', 'Vue.js', 'Django', 'Laravel', 'Node.js']

const options = [
  ...labels.slice(0, 4).map((label, value) => ({ value, label })),
  {
    label: 'backend',
    options: labels.slice(4).map((label, idx) => ({ value: idx + 4, label }))
  }
]

const options2 = [
  { value: 0, label: labels[0], selected: true },
  { value: 1, label: labels[1], selected: true, disabled: true },
  { value: 2, label: labels[2] },
  { value: 3, label: labels[3] },
  {
    label: 'backend',
    options: [
      { value: 4, label: labels[4] },
      { value: 5, label: labels[5], selected: true },
      { value: 6, label: labels[6] }
    ]
  }
]

const options14 = [
  { label: 'Frontend', options: options.slice(0, 4) },
  { label: 'Backend', options: options[4].options }
]

const options15 = [
  'angular', 'bootstrap', 'react', 'vue', 'django', 'laravel', 'node'
].map((value, i) => ({ value, label: labels[i] }))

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

const countries2 = [
  {
    value: 'pl',
    label: 'Poland',
    cities: [
      { value: 'warszawa', label: 'Warszawa' },
      { value: 'krakow', label: 'Kraków' },
      { value: 'lodz', label: 'Łódź' },
      { value: 'wroclaw', label: 'Wrocław' },
      { value: 'poznan', label: 'Poznań' }
    ]
  },
  {
    value: 'de',
    label: 'Germany',
    cities: [
      { value: 'berlin', label: 'Berlin' },
      { value: 'hamburg', label: 'Hamburg' },
      { value: 'munich', label: 'Munich' },
      { value: 'cologne', label: 'Cologne' },
      { value: 'frankfurt', label: 'Frankfurt' }
    ]
  },
  {
    value: 'us',
    label: 'United States',
    cities: [
      { value: 'new_york', label: 'New York' },
      { value: 'los_angeles', label: 'Los Angeles' },
      { value: 'chicago', label: 'Chicago' },
      { value: 'houston', label: 'Houston' },
      { value: 'phoenix', label: 'Phoenix' }
    ]
  },
  {
    value: 'es',
    label: 'Spain',
    cities: [
      { value: 'madrid', label: 'Madrid' },
      { value: 'barcelona', label: 'Barcelona' },
      { value: 'valencia', label: 'Valencia' },
      { value: 'seville', label: 'Seville' },
      { value: 'zaragoza', label: 'Zaragoza' }
    ]
  },
  {
    value: 'gb',
    label: 'United Kingdom',
    cities: [
      { value: 'london', label: 'London' },
      { value: 'birmingham', label: 'Birmingham' },
      { value: 'manchester', label: 'Manchester' },
      { value: 'glasgow', label: 'Glasgow' },
      { value: 'liverpool', label: 'Liverpool' }
    ]
  }
]

const countries = countries2.map(({ value, label }) => ({ value, label }))

const flags = {
  de: cifDe,
  es: cifEs,
  gb: cifGb,
  pl: cifPl,
  us: cifUs
}

const headerBtns = [
  {
    color: 'primary',
    disabled: (state) => state.selected >= state.total,
    action: (actions) => actions.selectAll(),
    label: (state) => `Select all (${state.total})`
  },
  {
    color: 'secondary',
    disabled: (state) => state.filtered === state.filteredSelected,
    action: (actions) => actions.selectFiltered(),
    label: (state) => `Select filtered (${state.filtered})`
  },
  {
    color: 'secondary',
    variant: 'outline',
    disabled: (state) => state.filteredSelected === 0,
    action: (actions) => actions.deselectFiltered(),
    label: (state) => `Deselect filtered (${state.filteredSelected})`
  },
  {
    color: 'danger',
    variant: 'outline',
    disabled: (state) => state.selected === 0,
    action: (actions) => actions.deselectAll(),
    label: (state) => `Deselect all (${state.selected})`
  }
]

const sizingCols = [
  { size: 'lg', type: 'counter', mb: true },
  { size: 'lg', mb: true },
  { size: 'sm', type: 'counter' },
  { size: 'sm' }
]

const s = Array(4).fill('')

for (let i = 0; i < 4; i++) {
  s[0] += `  {\n    value: ${i},\n    label: '${labels[i]}',\n  },\n`
}
for (let i = 0; i < 4; i++) {
  const extra = i === 0 ? '    selected: true,\n' : i === 1 ? '    selected: true,\n    disabled: true,\n' : ''
  s[1] += `  {\n    value: ${i},\n    label: '${labels[i]}',\n${extra}  },\n`
}
let b0 = '', b1 = ''
for (let i = 0; i < 3; i++) {
  b0 += `      {\n        value: ${i + 4},\n        label: '${labels[i + 4]}',\n      },\n`
  const extra = i === 1 ? '        selected: true,\n' : ''
  b1 += `      {\n        value: ${i + 4},\n        label: '${labels[i + 4]}',\n${extra}      },\n`
}
s[0] = `const options = [\n${s[0]}  {\n    label: 'backend',\n    options: [\n${b0}    ],\n  },\n]`
s[1] = `const options2 = [\n${s[1]}  {\n    label: 'backend',\n    options: [\n${b1}    ],\n  },\n]`

for (const item of sizingCols) {
  const mbAttr = item.mb ? ' className="mb-3"' : ''
  const mbClass = item.mb ? '.mb-3' : ''
  const typeAttr = item.type ? ` selectionType="${item.type}"` : ''
  const pTypeAttr = item.type ? `, selectionType="${item.type}"` : ''
  s[2] += `\n    <${c[4]} md={6}${mbAttr}>\n      <${c[0]} options={options}${typeAttr} size="${item.size}" />\n    </${c[4]}>`
  s[3] += `\n    ${c[4]}${mbClass}(md=6)\n      ${c[0]}(options=options${pTypeAttr}, size="${item.size}")`
}

const options14Code =
  `const options = [\n` +
  options14
    .map(
      (g) =>
        `  {\n    label: '${g.label}',\n    options: [\n` +
        g.options
          .map((o) => `      {\n        value: ${o.value},\n        label: '${o.label}',\n      },`)
          .join('\n') +
        `\n    ],\n  },`
    )
    .join('\n') +
  `\n]`

const options15Code =
  `const options = [\n` +
  options15
    .map((o) => `  {\n    value: '${o.value}',\n    label: '${o.label}',\n  },`)
    .join('\n') +
  `\n]`

const citiesCode =
  `const cities = [\n` +
  cities
    .map(
      (g) =>
        `  {\n    label: '${g.label}',\n    code: '${g.code}',\n    options: [\n` +
        g.options
          .map((o) => `      {\n        value: '${o.value}',\n        label: '${o.label}',\n      },`)
          .join('\n') +
        `\n    ],\n  },`
    )
    .join('\n') +
  `\n]`

const countriesCode =
  `const countries = [\n` +
  countries
    .map((cItem) => `  {\n    value: '${cItem.value}',\n    label: '${cItem.label}',\n  },`)
    .join('\n') +
  `\n]`

const flagsCode = `const flags = {\n  de: cifDe,\n  es: cifEs,\n  gb: cifGb,\n  pl: cifPl,\n  us: cifUs,\n}`

const countries2Code =
  `const countries2 = [\n` +
  countries2
    .map(
      (cItem) =>
        `  {\n    value: '${cItem.value}',\n    label: '${cItem.label}',\n    cities: [\n` +
        cItem.cities.map((ct) => `      { value: '${ct.value}', label: '${ct.label}' },`).join('\n') +
        `\n    ],\n  },`
    )
    .join('\n') +
  `\n]`

const sc = [
  `${c[15]([c[0]])}\n\n${s[0]}`,
  `${c[15]([c[0]])}\n\n${s[1]}`,
  `${c[15]([c[0]], true)}\nimport { ${c[1]} } from '@coreui/react'\n\n${s[0]}`,
  `${c[15]([c[0]])}\n\n${options14Code}`,
  `${c[15]([c[0]])}\nimport { ${c[2]} } from '@coreui/react'\n\n${options15Code}`,
  `${c[15]([c[0]])}\nimport { ${c[3]}, ${c[4]} } from '@coreui/react'\nimport { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'\nimport CIcon from '@coreui/icons-react'\n\n${citiesCode}\n\n${countriesCode}\n\n${flagsCode}`,
  `${c[15]([c[0]], true)}\nimport { ${c[3]}, ${c[4]} } from '@coreui/react'\nimport { cifPl, cifDe, cifUs, cifEs, cifGb } from '@coreui/icons'\nimport CIcon from '@coreui/icons-react'\n\n${flagsCode}\n\n${countries2Code}`,
  `${c[15]([c[0]])}\nimport { ${c[3]}, ${c[4]} } from '@coreui/react'\n\n${s[0]}`,
  `${c[15]([c[0]], true)}\n\n// External fetch function\nconst fetchUsers = async (name = '') => {\n  const res = await fetch(\`https://apitest.coreui.io/demos/users?first_name=\${name}\`)\n  return res.json()\n}`
]

const singleTag = (attrs, scIdx = 0, pugAttrs = attrs) => [
  `    <${c[0]} ${attrs} />`,
  `    ${c[0]}(${pugAttrs})`,
  scIdx,
  false,
  ''
]

const ex = [
  [
    `    <${c[0]}
      label="${c[6]}"
      options={options}
      text="${c[7]}"
      search="${c[8]}"
      value={[2, 3, 5]}
    />`,
    `    ${c[0]}(
      label="${c[6]}",
      options=options,
      text="${c[7]}",
      search="${c[8]}",
      value=[2, 3, 5]
    )`,
    0,
    false,
    ''
  ],
  singleTag('options={options2} search={false}', 1, 'options=options2, search=false'),
  singleTag(`options={options} search="${c[8]}"`, 0, `options=options, search="${c[8]}"`),
  singleTag('allowCreateOptions options={options}', 0, 'allowCreateOptions, options=options'),
  singleTag('clearSearchOnSelect options={options}', 0, 'clearSearchOnSelect, options=options'),
  singleTag('options={options2} selectionType="counter"', 1, 'options=options2, selectionType="counter"'),
  singleTag('options={options2} selectionType="tags"', 1, 'options=options2, selectionType="tags"'),
  singleTag('options={options2} selectionType="text"', 1, 'options=options2, selectionType="text"'),
  singleTag('options={options} search', 0, 'options=options, search'),
  singleTag('options={options} search selectAllMode="filtered"', 0, 'options=options, search, selectAllMode="filtered"'),
  singleTag('options={options} search', 0, 'options=options, search'),
  singleTag('options={options} search hideSelectAllOnSearchNoResults={false}', 0, 'options=options, search, hideSelectAllOnSearchNoResults=false'),
  [
    `    {limitReached && (
      <${c[1]} color="warning" dismissible onClose={() => setLimitReached(false)}>
        ${c[9]}
      </${c[1]}>
    )}
    <${c[0]}
      options={options}
      search
      selectionLimit={3}
      onSelectionLimit={() => setLimitReached(true)}
    />`,
    `    if limitReached
      ${c[1]}(color="warning", dismissible, onClose=() => setLimitReached(false))
        | ${c[9]}
    ${c[0]}(
      options=options,
      search,
      selectionLimit=3,
      onSelectionLimit=() => setLimitReached(true)
    )`,
    2,
    true,
    'const [limitReached, setLimitReached] = useState(false)'
  ],
  singleTag('options={options} search optionsGroupsSelectable', 3, 'options=options, search, optionsGroupsSelectable'),
  [
    `    <${c[0]}
      options={options}
      placeholder="${c[10]}"
      search
      headerTemplate={(state, actions) => (
        <div className="d-flex flex-wrap gap-2">
          <${c[2]}
            size="sm"
            color="primary"
            disabled={state.selected >= state.total}
            onClick={() => actions.selectAll()}
          >
            Select all ({state.total})
          </${c[2]}>
          <${c[2]}
            size="sm"
            color="secondary"
            disabled={state.filtered === state.filteredSelected}
            onClick={() => actions.selectFiltered()}
          >
            Select filtered ({state.filtered})
          </${c[2]}>
          <${c[2]}
            size="sm"
            color="secondary"
            variant="outline"
            disabled={state.filteredSelected === 0}
            onClick={() => actions.deselectFiltered()}
          >
            Deselect filtered ({state.filteredSelected})
          </${c[2]}>
          <${c[2]}
            size="sm"
            color="danger"
            variant="outline"
            disabled={state.selected === 0}
            onClick={() => actions.deselectAll()}
          >
            Deselect all ({state.selected})
          </${c[2]}>
        </div>
      )}
    />`,
    `    ${c[0]}(
      options=options,
      placeholder="${c[10]}",
      search,
      headerTemplate=(state, actions) => (
        div.d-flex.flex-wrap.gap-2
          ${c[2]}(size="sm", color="primary", disabled=state.selected >= state.total, onClick=() => actions.selectAll()) Select all (#{state.total})
          ${c[2]}(size="sm", color="secondary", disabled=state.filtered === state.filteredSelected, onClick=() => actions.selectFiltered()) Select filtered (#{state.filtered})
          ${c[2]}(size="sm", color="secondary", variant="outline", disabled=state.filteredSelected === 0, onClick=() => actions.deselectFiltered()) Deselect filtered (#{state.filteredSelected})
          ${c[2]}(size="sm", color="danger", variant="outline", disabled=state.selected === 0, onClick=() => actions.deselectAll()) Deselect all (#{state.selected})
      )
    )`,
    4,
    false,
    ''
  ],
  singleTag('multiple={false} options={options}', 0, 'multiple=false, options=options'),
  [
    `    <${c[3]}>
      <${c[4]} md={6}>
        <${c[0]}
          label="${c[11]}"
          options={countries}
          optionsStyle="text"
          optionsTemplate={(option) => (
            <div className="d-flex">
              <${c[5]} className="me-3" icon={flags[option.value]} size="xl" /> {option.label}
            </div>
          )}
        />
      </${c[4]}>
      <${c[4]} md={6}>
        <${c[0]}
          label="${c[12]}"
          options={cities}
          optionsGroupsTemplate={(option) => (
            <div className="d-flex align-items-center">
              <${c[5]} className="me-3" icon={flags[option.code]} size="xl" /> {option.label}
            </div>
          )}
        />
      </${c[4]}>
    </${c[3]}>`,
    `    ${c[3]}
      ${c[4]}(md=6)
        ${c[0]}(
          label="${c[11]}",
          options=countries,
          optionsStyle="text",
          optionsTemplate=(option) => (
            div.d-flex
              ${c[5]}.me-3(icon=flags[option.value], size="xl")
              |  #{option.label}
          )
        )
      ${c[4]}(md=6)
        ${c[0]}(
          label="${c[12]}",
          options=cities,
          optionsGroupsTemplate=(option) => (
            div.d-flex.align-items-center
              ${c[5]}.me-3(icon=flags[option.code], size="xl")
              |  #{option.label}
          )
        )`,
    5,
    false,
    ''
  ],
  [
    `    <${c[3]}>
      <${c[4]} md={6}>
        <${c[0]}
          label="${c[11]}"
          multiple={false}
          options={countries2}
          optionsStyle="text"
          onChange={(country) => setCities(country.length ? country[0].cities : [])}
          optionsTemplate={(option) => (
            <div className="d-flex">
              <${c[5]} className="me-3" icon={flags[option.value]} size="xl" /> {option.label}
            </div>
          )}
        />
      </${c[4]}>
      <${c[4]} md={6}>
        <${c[0]}
          label="${c[12]}"
          multiple={false}
          options={cities}
          optionsStyle="text"
          resetSelectionOnOptionsChange
        />
      </${c[4]}>
    </${c[3]}>`,
    `    ${c[3]}
      ${c[4]}(md=6)
        ${c[0]}(
          label="${c[11]}",
          multiple=false,
          options=countries2,
          optionsStyle="text",
          onChange=(country) => setCities(country.length ? country[0].cities : []),
          optionsTemplate=(option) => (
            div.d-flex
              ${c[5]}.me-3(icon=flags[option.value], size="xl")
              |  #{option.label}
          )
        )
      ${c[4]}(md=6)
        ${c[0]}(
          label="${c[12]}",
          multiple=false,
          options=cities,
          optionsStyle="text",
          resetSelectionOnOptionsChange
        )`,
    6,
    false,
    'const [cities, setCities] = useState([])'
  ],
  singleTag('options={options2} disabled', 1, 'options=options2, disabled'),
  [
    `    <${c[3]}>${s[2]}\n    </${c[3]}>`,
    `    ${c[3]}${s[3]}`,
    7,
    false,
    ''
  ],
  singleTag('options={options} search={false} virtualScroller', 0, 'options=options, search=false, virtualScroller'),
  [
    `    <${c[0]}
      label="${c[13]}"
      loading={loading}
      options={users}
      search={{
        external: true,
        global: true,
      }}
      text="${c[14]}"
      virtualScroller
      onShow={() => getUsers()}
      onFilterChange={(value) => getUsers(value)}
    />`,
    `    ${c[0]}(
      label="${c[13]}",
      loading=loading,
      options=users,
      search={ external: true, global: true },
      text="${c[14]}",
      virtualScroller,
      onShow=() => getUsers(),
      onFilterChange=(value) => getUsers(value)
    )`,
    8,
    false,
    'const [loading, setLoading] = useState(false)\n  const [users, setUsers] = useState([])\n  const getUsers = async (name = \'\') => {\n    setLoading(true)\n    try {\n      const res = await fetch(`https://apitest.coreui.io/demos/users?first_name=${name}`)\n      const data = await res.json()\n      setUsers(data.records.map((r) => ({ value: r.id, label: r.first_name })))\n    } catch {\n      setUsers([])\n    } finally {\n      setLoading(false)\n    }\n  }'
  ]
].map(([h, p, i, isFrag, stateDecl]) => [c[16](h, sc[i], isFrag, stateDecl), c[17](p, sc[i], stateDecl)])

const apiItems = [
  {
    name: c[0],
    note: '外層為 CFormControlWrapper，支援 label、text、feedback 等屬性。選取變動透過 onChange 接收選取的選項陣列。',
    props: [
      { name: 'allowCreateOptions', type: 'boolean', default: 'false', desc: '允許在搜尋框輸入文字後建立新自訂選項。' },
      { name: 'ariaCleanerLabel', type: 'string', default: "'Clear all selections'", desc: '清除全部按鈕的 aria-label。' },
      { name: 'ariaIndicatorLabel', type: 'string', default: "'Toggle visibility of options menu'", desc: '展開／收合指示按鈕的 aria-label。' },
      { name: 'ariaSearchLabel', type: 'string', default: "'Search options'", desc: '搜尋輸入框的 aria-label。' },
      { name: 'ariaTagDeleteLabel', type: 'string', default: "'Remove'", desc: '標籤（tags）刪除按鈕 aria-label 的前綴。' },
      { name: 'cleaner', type: 'boolean', default: 'true', desc: '有選取項目且未停用時顯示清除全部按鈕。' },
      { name: 'clearSearchOnSelect', type: 'boolean', default: 'false', desc: '選取選項後清空搜尋關鍵字。' },
      { name: 'container', type: 'string | HTMLElement', default: "'body'", desc: 'portal 為 true 時下拉清單掛載的容器。' },
      { name: 'deselectAllLabel', type: 'string', default: "'Deselect all'", desc: '取消全選按鈕文字。' },
      { name: 'deselectFilteredLabel', type: 'string', default: "'Deselect filtered'", desc: '取消過濾全選按鈕文字。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用組件。' },
      { name: 'feedback', type: 'string', desc: '通用回饋文字。' },
      { name: 'feedbackInvalid', type: 'string', desc: '無效狀態的回饋文字。' },
      { name: 'feedbackValid', type: 'string', desc: '有效狀態的回饋文字。' },
      { name: 'headerTemplate', type: '(state: HeaderState, actions: HeaderActions) => React.ReactNode', desc: '自訂下拉清單頂部 header 區域的渲染函式。' },
      { name: 'hideSelectAllOnSearchNoResults', type: 'boolean', default: 'true', desc: '搜尋無結果時隱藏全選按鈕。' },
      { name: 'id', type: 'string', desc: '組件識別 id。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '套用無效樣式（is-invalid）。' },
      { name: 'label', type: 'string', desc: '組件標籤文字。' },
      { name: 'loading', type: 'boolean', default: 'false', desc: '是否顯示載入中遮罩。' },
      { name: 'multiple', type: 'boolean', default: 'true', desc: '是否為多選模式；設為 false 為單選。' },
      { name: 'name', type: 'string', desc: '隱藏原生 select 的 name 屬性。' },
      { name: 'options', type: 'Option[]', default: '[]', desc: '選項陣列或群組陣列。' },
      { name: 'optionsGroupsSelectable', type: 'boolean', default: 'false', desc: '群組標題是否可點擊全選該組。' },
      { name: 'optionsGroupsStyle', type: "'checkbox' | 'text'", default: "'checkbox'", desc: '群組標題樣式。' },
      { name: 'optionsGroupsTemplate', type: '(group: OptionGroup) => React.ReactNode', desc: '自訂群組標題渲染函式。' },
      { name: 'optionsMaxHeight', type: 'number | string', default: "'auto'", desc: '清單最大高度。' },
      { name: 'optionsStyle', type: "'checkbox' | 'text'", default: "'checkbox'", desc: '選項樣式。' },
      { name: 'optionsTemplate', type: '(option: Option) => React.ReactNode', desc: '自訂單一選項渲染函式。' },
      { name: 'placeholder', type: 'string', default: "'Select...'", desc: '尚未選取時的提示文字。' },
      { name: 'portal', type: 'boolean', default: 'false', desc: '是否將下拉清單透過 portal 傳送至外部容器。' },
      { name: 'required', type: 'boolean', default: 'false', desc: '原生 select 是否必填。' },
      { name: 'resetSelectionOnOptionsChange', type: 'boolean', default: 'false', desc: 'options 改變時自動重設選取狀態。' },
      { name: 'search', type: "boolean | 'external' | 'global' | object", default: 'true', desc: '搜尋模式。' },
      { name: 'searchNoResultsLabel', type: 'string', default: "'No results found'", desc: '無搜尋結果時顯示的文字。' },
      { name: 'selectAll', type: 'boolean', default: 'true', desc: '多選時是否顯示全選按鈕。' },
      { name: 'selectAllLabel', type: 'string', default: "'Select all'", desc: '全選按鈕文字。' },
      { name: 'selectAllMode', type: "'all' | 'filtered'", default: "'all'", desc: '全選按鈕作用模式。' },
      { name: 'selectAllStyle', type: "'checkbox' | 'text'", default: "'checkbox'", desc: '全選按鈕樣式。' },
      { name: 'selectFilteredLabel', type: 'string', default: "'Select filtered'", desc: '過濾全選按鈕文字。' },
      { name: 'selectionLimit', type: 'number', desc: '最多可選取的項目數限制。' },
      { name: 'selectionType', type: "'tags' | 'counter' | 'text'", default: "'tags'", desc: '已選項目的呈現方式。' },
      { name: 'selectionTypeCounterText', type: 'string', default: "'item(s) selected'", desc: 'counter 模式時的計數文字後綴。' },
      { name: 'size', type: "'sm' | 'lg'", desc: '組件尺寸。' },
      { name: 'text', type: 'string', desc: '組件下方的輔助說明文字。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息是否改用 tooltip 樣式。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '套用有效樣式（is-valid）。' },
      { name: 'value', type: 'string | number | (string | number)[]', desc: '受控選取值。' },
      { name: 'virtualScroller', type: 'boolean', default: 'false', desc: '是否啟用虛擬滾動提升大量資料渲染效能。' },
      { name: 'visible', type: 'boolean', default: 'false', desc: '控制下拉清單是否展開。' },
      { name: 'visibleItems', type: 'number', default: '10', desc: '虛擬滾動同時可見的項目數。' }
    ],
    events: [
      { name: 'onChange', args: '(selected: Option[])', desc: '選取項目改變時觸發。' },
      { name: 'onFilterChange', args: '(query: string)', desc: '搜尋輸入文字改變時觸發。' },
      { name: 'onHide', args: '()', desc: '下拉清單收合時觸發。' },
      { name: 'onSelectionLimit', args: '(limit: number)', desc: '達到選取上限後再次嘗試選取時觸發。' },
      { name: 'onShow', args: '()', desc: '下拉清單展開時觸發。' }
    ]
  }
]

export function MultiSelectPage() {
  const [limitReached, setLimitReached] = useState(false)
  const [availableCities, setAvailableCities] = useState([])
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState([])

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

  return (
    <>
      <h2 id="examples">Examples</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CMultiSelect
          label={c[6]}
          options={options}
          text={c[7]}
          search={c[8]}
          value={[2, 3, 5]}
        />
      </TestDocCard>

      <h2 id="search">Search</h2>
      <h3 id="disable-search">Disable search</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CMultiSelect options={options2} search={false} />
      </TestDocCard>

      <h3 id="global-search">Global search</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        <CMultiSelect options={options} search={c[8]} />
      </TestDocCard>

      <h2 id="modes">Modes</h2>
      <h3 id="allow-create-options">Allow create options</h3>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CMultiSelect allowCreateOptions options={options} />
      </TestDocCard>

      <h3 id="clear-search-on-select">Clear search on select</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        <CMultiSelect clearSearchOnSelect options={options} />
      </TestDocCard>

      <h2 id="selection-types">Selection types</h2>
      <h3 id="counter">Counter</h3>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        <CMultiSelect options={options2} selectionType="counter" />
      </TestDocCard>

      <h3 id="tags">Tags</h3>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CMultiSelect options={options2} selectionType="tags" />
      </TestDocCard>

      <h3 id="text">Text</h3>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        <CMultiSelect options={options2} selectionType="text" />
      </TestDocCard>

      <h2 id="select-all">Select all</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CMultiSelect options={options} search />
      </TestDocCard>

      <h3 id="acting-on-filtered-options">Acting on filtered options</h3>
      <TestDocCard code={ex[9][0]} jsxCode={ex[9][0]} pugCode={ex[9][1]}>
        <CMultiSelect options={options} search selectAllMode="filtered" />
      </TestDocCard>

      <h3 id="hiding-select-all-when-search-has-no-results">Hiding select all when search has no results</h3>
      <TestDocCard code={ex[10][0]} jsxCode={ex[10][0]} pugCode={ex[10][1]}>
        <CMultiSelect options={options} search />
      </TestDocCard>

      <TestDocCard code={ex[11][0]} jsxCode={ex[11][0]} pugCode={ex[11][1]}>
        <CMultiSelect options={options} search hideSelectAllOnSearchNoResults={false} />
      </TestDocCard>

      <h2 id="selection-limit">Selection limit</h2>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        {limitReached && (
          <CAlert
            color="warning"
            dismissible
            onClose={() => setLimitReached(false)}
          >
            {c[9]}
          </CAlert>
        )}
        <CMultiSelect
          options={options}
          search
          selectionLimit={3}
          onSelectionLimit={() => setLimitReached(true)}
        />
      </TestDocCard>

      <h2 id="selectable-groups">Selectable groups</h2>
      <TestDocCard code={ex[13][0]} jsxCode={ex[13][0]} pugCode={ex[13][1]}>
        <CMultiSelect options={options14} search optionsGroupsSelectable />
      </TestDocCard>

      <h2 id="custom-dropdown-header">Custom dropdown header</h2>
      <TestDocCard code={ex[14][0]} jsxCode={ex[14][0]} pugCode={ex[14][1]}>
        <CMultiSelect
          options={options15}
          placeholder={c[10]}
          search
          headerTemplate={(state, actions) => (
            <div className="d-flex flex-wrap gap-2">
              {headerBtns.map((btn, idx) => (
                <CButton
                  key={idx}
                  size="sm"
                  color={btn.color}
                  variant={btn.variant}
                  disabled={btn.disabled(state)}
                  onClick={() => btn.action(actions)}
                >
                  {btn.label(state)}
                </CButton>
              ))}
            </div>
          )}
        />
      </TestDocCard>

      <h2 id="single-selection">Single Selection</h2>
      <TestDocCard code={ex[15][0]} jsxCode={ex[15][0]} pugCode={ex[15][1]}>
        <CMultiSelect multiple={false} options={options} />
      </TestDocCard>

      <h2 id="custom-options-and-options-group-labels">Custom options and options group labels</h2>
      <TestDocCard code={ex[16][0]} jsxCode={ex[16][0]} pugCode={ex[16][1]}>
        <CRow>
          <CCol md={6}>
            <CMultiSelect
              label={c[11]}
              options={countries}
              optionsStyle="text"
              optionsTemplate={(option) => (
                <div className="d-flex">
                  <CIcon className="me-3" icon={flags[option.value]} size="xl" /> {option.label}
                </div>
              )}
            />
          </CCol>
          <CCol md={6}>
            <CMultiSelect
              label={c[12]}
              options={cities}
              optionsGroupsTemplate={(option) => (
                <div className="d-flex align-items-center">
                  <CIcon className="me-3" icon={flags[option.code]} size="xl" /> {option.label}
                </div>
              )}
            />
          </CCol>
        </CRow>
      </TestDocCard>

      <h2 id="coordinated-selection">Coordinated selection</h2>
      <TestDocCard code={ex[17][0]} jsxCode={ex[17][0]} pugCode={ex[17][1]}>
        <CRow>
          <CCol md={6}>
            <CMultiSelect
              label={c[11]}
              multiple={false}
              options={countries2}
              optionsStyle="text"
              onChange={(country) => setAvailableCities(country.length ? country[0].cities : [])}
              optionsTemplate={(option) => (
                <div className="d-flex">
                  <CIcon className="me-3" icon={flags[option.value]} size="xl" /> {option.label}
                </div>
              )}
            />
          </CCol>
          <CCol md={6}>
            <CMultiSelect
              label={c[12]}
              multiple={false}
              options={availableCities}
              optionsStyle="text"
              resetSelectionOnOptionsChange
            />
          </CCol>
        </CRow>
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[18][0]} jsxCode={ex[18][0]} pugCode={ex[18][1]}>
        <CMultiSelect options={options2} disabled />
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[19][0]} jsxCode={ex[19][0]} pugCode={ex[19][1]}>
        <CRow>
          {sizingCols.map((item, idx) => (
            <CCol
              key={idx}
              md={6}
              className={item.mb ? 'mb-3' : undefined}
            >
              <CMultiSelect options={options} selectionType={item.type} size={item.size} />
            </CCol>
          ))}
        </CRow>
      </TestDocCard>

      <h2 id="virtual-scroller-1000-records">Virtual Scroller (1000 records)</h2>
      <TestDocCard code={ex[20][0]} jsxCode={ex[20][0]} pugCode={ex[20][1]}>
        <CMultiSelect options={options} search={false} virtualScroller />
      </TestDocCard>

      <h2 id="external-data">External Data</h2>
      <TestDocCard code={ex[21][0]} jsxCode={ex[21][0]} pugCode={ex[21][1]}>
        <CMultiSelect
          label={c[13]}
          loading={loading}
          options={users}
          search={{
            external: true,
            global: true
          }}
          text={c[14]}
          virtualScroller
          onShow={() => getUsers()}
          onFilterChange={(value) => getUsers(value)}
        />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default MultiSelectPage
