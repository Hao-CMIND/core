/**
 * 複選框組件文檔與實體驗證頁面 (CheckboxPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CFormCheck } from '@/coreui/components/CFormCheck.jsx'

const c = [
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
  (id, btn, label, extra = '', pugExtra = '') => [
    `  <${c[0]}\n    id="${id}"\n    button={${btn}}\n    autoComplete="off"\n    label="${label}"${extra}\n  />`,
    `  ${c[0]}#${id}(\n    button=${btn},\n    autoComplete="off",\n    label="${label}"${pugExtra || extra}\n  )`
  ],
  (list, stateDecl = '') => {
    const hook = stateDecl ? ', { useState }' : ''
    return `import React${hook} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`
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

const ex1Items = [
  ['flexCheckDefault', c[1], false],
  ['flexCheckChecked', c[2], true]
]

const names = ['Lucas', 'Andrew', 'Anna']

const ex5Items = [
  [c[4], false],
  [c[5], true]
]

const ex6Items = [
  ['defaultCheck1', c[1], false],
  ['defaultCheck2', c[4], true]
]

const ex7Items = [
  [1, '1', false],
  [2, '2', false],
  [3, '3 (disabled)', true]
]

const ex8Items = [
  [1, c[10], false],
  [2, c[11], true]
]

const toggleCards = [
  ['btn-check', c[6], false, false],
  ['btn-check-2', c[7], true, false],
  ['btn-check-3', c[8], false, true]
]

const outlinedItems = [
  ['btn-check-outlined', 'primary', c[6], false],
  ['btn-check-2-outlined', 'secondary', c[7], true]
]

const sc = [
  c[13]([c[0]]),
  c[13]([c[0]], 'true'),
  c[13]([c[0]], 'true')
]

const s = Array(12).fill('')

for (const [id, label, chk] of ex1Items) {
  const attr = chk ? ' defaultChecked' : ''
  const pugAttr = chk ? ', defaultChecked' : ''
  s[0] += `\n    <${c[0]} id="${id}" label="${label}"${attr} />`
  s[1] += `\n    ${c[0]}#${id}(label="${label}"${pugAttr})`
}

for (const name of names) {
  const id = name.toLowerCase()
  s[2] += `\n    <${c[0]}\n      id="${id}"\n      checked={checkedNames.includes('${name}')}\n      onChange={() => handleCheck('${name}')}\n      value="${name}"\n      label="${name}"\n    />`
  s[3] += `\n    ${c[0]}#${id}(\n      checked=checkedNames.includes('${name}'),\n      onChange=() => handleCheck('${name}'),\n      value="${name}",\n      label="${name}"\n    )`
}

for (const [label, chk] of ex5Items) {
  const attr = chk ? ' defaultChecked disabled' : ' disabled'
  const pugAttr = chk ? '(label="' + label + '", defaultChecked, disabled)' : '(label="' + label + '", disabled)'
  s[4] += `\n    <${c[0]} label="${label}"${attr} />`
  s[5] += `\n    ${c[0]}${pugAttr}`
}

for (const [id, label, dis] of ex6Items) {
  const attr = dis ? ' disabled' : ''
  const pugAttr = dis ? ', disabled' : ''
  s[6] += `\n    <${c[0]} id="${id}" label="${label}"${attr} />`
  s[7] += `\n    ${c[0]}#${id}(label="${label}"${pugAttr})`
}

for (const [n, label, dis] of ex7Items) {
  const attr = dis ? ' disabled' : ''
  const pugAttr = dis ? ', disabled' : ''
  s[8] += `\n    <${c[0]} inline id="inlineCheckbox${n}" value="option${n}" label="${label}"${attr} />`
  s[9] += `\n    ${c[0]}#inlineCheckbox${n}(inline, value="option${n}", label="${label}"${pugAttr})`
}

for (const [id, color, label, chk] of outlinedItems) {
  const [bh, bp] = c[12](
    id,
    `{ color: '${color}', variant: 'outline' }`,
    label,
    chk ? '\n    defaultChecked' : '',
    chk ? ',\n    defaultChecked' : ''
  )
  s[10] += `\n${bh}`
  s[11] += `\n${bp}`
}

const vModelSingleDecl = 'const [checked, setChecked] = useState(true)'
const vModelMultiDecl = `const [checkedNames, setCheckedNames] = useState(['Andrew'])\n\n  const handleCheck = (name) => {\n    setCheckedNames((prev) =>\n      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]\n    )\n  }`

const ex = [
  [c[14](s[0].slice(1), sc[0], true), c[15](s[1].slice(1), sc[0])],
  [
    c[14](
      `    <${c[0]}\n      id="flexCheckDefaultVModel"\n      checked={checked}\n      onChange={(e) => setChecked(e.target.checked)}\n      label="${c[1]}"\n    />\n    <div>${c[7]}: {String(checked)}</div>`,
      sc[1],
      true,
      vModelSingleDecl
    ),
    c[15](
      `    ${c[0]}#flexCheckDefaultVModel(\n      checked=checked,\n      onChange=(e) => setChecked(e.target.checked),\n      label="${c[1]}"\n    )\n    div ${c[7]}: #{String(checked)}`,
      sc[1],
      vModelSingleDecl
    )
  ],
  [
    c[14](
      `${s[2].slice(1)}\n    <div>${c[9]}{JSON.stringify(checkedNames)}</div>`,
      sc[2],
      true,
      vModelMultiDecl
    ),
    c[15](
      `${s[3].slice(1)}\n    div ${c[9]}#{JSON.stringify(checkedNames)}`,
      sc[2],
      vModelMultiDecl
    )
  ],
  [
    c[14](`  <${c[0]} id="flexCheckIndeterminate" label="${c[3]}" indeterminate />`, sc[0]),
    c[15](`  ${c[0]}#flexCheckIndeterminate(label="${c[3]}", indeterminate)`, sc[0])
  ],
  [c[14](s[4].slice(1), sc[0], true), c[15](s[5].slice(1), sc[0])],
  [c[14](s[6].slice(1), sc[0], true), c[15](s[7].slice(1), sc[0])],
  [c[14](s[8].slice(1), sc[0], true), c[15](s[9].slice(1), sc[0])],
  [
    c[14](
      `    <${c[0]} reverse id="reverseCheckbox1" value="option1" label="${c[10]}" />\n    <${c[0]}\n      reverse\n      id="reverseCheckbox2"\n      value="option2"\n      label="${c[11]}"\n      disabled\n    />`,
      sc[0],
      true
    ),
    c[15](
      `    ${c[0]}#reverseCheckbox1(reverse, value="option1", label="${c[10]}")\n    ${c[0]}#reverseCheckbox2(\n      reverse,\n      value="option2",\n      label="${c[11]}",\n      disabled\n    )`,
      sc[0]
    )
  ],
  [
    c[14](`  <${c[0]} id="checkboxNoLabel" value="" aria-label="..." />`, sc[0]),
    c[15](`  ${c[0]}#checkboxNoLabel(value="", aria-label="...")`, sc[0])
  ],
  ...toggleCards.map(([id, label, chk, dis]) => {
    const extraH = `${chk ? '\n    defaultChecked' : ''}${dis ? '\n    disabled' : ''}`
    const extraP = `${chk ? ',\n    defaultChecked' : ''}${dis ? ',\n    disabled' : ''}`
    const [h, p] = c[12](id, `{ color: 'primary' }`, label, extraH, extraP)
    return [c[14](h, sc[0]), c[15](p, sc[0])]
  }),
  [c[14](s[10].slice(1), sc[0], true), c[15](s[11].slice(1), sc[0])]
]

const apiItems = [
  {
    name: 'CFormCheck',
    props: [
      {
        name: 'button',
        type: 'boolean | { color?: string, variant?: string, size?: string, shape?: string }',
        desc: '將 Checkbox 渲染為按鈕樣式（btn-check）。'
      },
      { name: 'className', type: 'string', desc: '自訂根容器 CSS 類別名稱。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用控制項。' },
      { name: 'feedback', type: 'ReactNode', desc: '通用回饋訊息，在 valid 或 invalid 為 true 時顯示。' },
      { name: 'feedbackInvalid', type: 'ReactNode', desc: '無效回饋訊息（套用 invalid-feedback）。' },
      { name: 'feedbackValid', type: 'ReactNode', desc: '有效回饋訊息（套用 valid-feedback）。' },
      { name: 'floatingLabel', type: 'ReactNode', desc: '浮動標籤內容。' },
      { name: 'hitArea', type: "'full'", desc: '擴展點擊範圍（套用 stretched-link）。' },
      { name: 'id', type: 'string', desc: '控制項的 HTML id，並作為關聯 label 的 htmlFor。' },
      { name: 'indeterminate', type: 'boolean', default: 'false', desc: '設定 indeterminate 不確定狀態。' },
      { name: 'inline', type: 'boolean', default: 'false', desc: '設為行內排列（form-check-inline）。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '標示為無效狀態，控制項加上 is-invalid class。' },
      { name: 'label', type: 'ReactNode', desc: '控制項關聯的標籤文字或節點。' },
      { name: 'reverse', type: 'boolean', default: 'false', desc: '反向排列，勾選框在標籤右側（form-check-reverse）。' },
      { name: 'tooltipFeedback', type: 'boolean', default: 'false', desc: '回饋訊息改用 tooltip 樣式（invalid-tooltip / valid-tooltip）。' },
      { name: 'type', type: "'checkbox' | 'radio'", default: "'checkbox'", desc: '輸入控制項類型。' },
      { name: 'valid', type: 'boolean', default: 'false', desc: '標示為有效狀態，控制項加上 is-valid class。' }
    ]
  }
]

export function CheckboxPage() {
  const [checked, setChecked] = useState(true)
  const [checkedNames, setCheckedNames] = useState(['Andrew'])

  const handleCheckNameChange = (name) => {
    setCheckedNames((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    )
  }

  return (
    <>
      <h2 id="checks">Checks</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        {ex1Items.map(([id, label, chk]) => (
          <CFormCheck key={id} id={id} label={label} defaultChecked={chk} />
        ))}
      </TestDocCard>

      <h3 id="vmodel">vModel</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        <CFormCheck
          id="flexCheckDefaultVModel"
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
          label={c[1]}
        />
        <div>
          {c[7]}: {String(checked)}
        </div>
      </TestDocCard>

      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {names.map((name) => (
          <CFormCheck
            key={name}
            id={name.toLowerCase()}
            checked={checkedNames.includes(name)}
            onChange={() => handleCheckNameChange(name)}
            value={name}
            label={name}
          />
        ))}
        <div>
          {c[9]}
          {JSON.stringify(checkedNames)}
        </div>
      </TestDocCard>

      <h2 id="indeterminate">Indeterminate</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CFormCheck id="flexCheckIndeterminate" label={c[3]} indeterminate />
      </TestDocCard>

      <h3 id="disabled">Disabled</h3>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        {ex5Items.map(([label, chk]) => (
          <CFormCheck key={label} label={label} defaultChecked={chk} disabled />
        ))}
      </TestDocCard>

      <h2 id="default-stacked">Default (stacked)</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        {ex6Items.map(([id, label, dis]) => (
          <CFormCheck key={id} id={id} label={label} disabled={dis} />
        ))}
      </TestDocCard>

      <h2 id="inline">Inline</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        {ex7Items.map(([n, label, dis]) => (
          <CFormCheck
            key={n}
            id={`inlineCheckbox${n}`}
            inline
            value={`option${n}`}
            label={label}
            disabled={dis}
          />
        ))}
      </TestDocCard>

      <h2 id="reverse">Reverse</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        {ex8Items.map(([n, label, dis]) => (
          <CFormCheck
            key={n}
            id={`reverseCheckbox${n}`}
            reverse
            value={`option${n}`}
            label={label}
            disabled={dis}
          />
        ))}
      </TestDocCard>

      <h2 id="without-labels">Without labels</h2>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        <CFormCheck id="checkboxNoLabel" value="" aria-label="..." />
      </TestDocCard>

      <h2 id="toggle-buttons">Toggle buttons</h2>
      {toggleCards.map(([id, label, chk, dis], idx) => (
        <TestDocCard
          key={id}
          code={ex[9 + idx][0]}
          jsxCode={ex[9 + idx][0]}
          pugCode={ex[9 + idx][1]}
        >
          <CFormCheck
            id={id}
            button={{ color: 'primary' }}
            autoComplete="off"
            label={label}
            defaultChecked={chk}
            disabled={dis}
          />
        </TestDocCard>
      ))}

      <h3 id="outlined-styles">Outlined styles</h3>
      <TestDocCard code={ex[12][0]} jsxCode={ex[12][0]} pugCode={ex[12][1]}>
        {outlinedItems.map(([id, color, label, chk]) => (
          <CFormCheck
            key={id}
            id={id}
            button={{ color, variant: 'outline' }}
            autoComplete="off"
            label={label}
            defaultChecked={chk}
          />
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default CheckboxPage
