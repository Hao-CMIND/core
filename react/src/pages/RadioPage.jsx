/**
 * 單選按鈕組件文檔與實體驗證頁面 (RadioPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CFormCheck } from '@/coreui/components/CFormCheck.jsx'

const c = [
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

const defaultRadios = [
  { id: 'flexRadioDefault1', label: c[2] },
  { id: 'flexRadioDefault2', label: c[3], checked: true }
]

const vModelRadios = ['One', 'Two', 'Three', 'Four', 'Five']

const disabledRadios = [
  { id: 'flexRadioDisabled', label: c[4] },
  { id: 'flexRadioCheckedDisabled', label: c[5], checked: true }
]

const stackedRadios = [
  { id: 'exampleRadios1', value: 'option1', label: c[2], checked: true },
  { id: 'exampleRadios2', value: 'option2', label: c[6] },
  { id: 'exampleRadios3', value: 'option3', label: c[4], disabled: true }
]

const inlineRadios = [
  { id: 'inlineCheckbox1', value: 'option1', label: '1' },
  { id: 'inlineCheckbox2', value: 'option2', label: '2' },
  { id: 'inlineCheckbox3', value: 'option3', label: '3 (disabled)', disabled: true }
]

const reverseRadios = [
  { id: 'reverseOption1', value: 'option1', label: c[7] },
  { id: 'reverseOption2', value: 'option2', label: c[8], disabled: true }
]

const toggleRadios = [
  { id: 'option1', label: c[9], checked: true },
  { id: 'option2', label: c[10] },
  { id: 'option3', label: c[10], disabled: true },
  { id: 'option4', label: c[10] }
]

const outlinedRadios = [
  { id: 'success-outlined', color: 'success', checked: true },
  { id: 'danger-outlined', color: 'danger' }
]

const sc = [
  c[11]([c[0]]),
  c[11]([c[0]], 'true')
]

const s = Array(16).fill('')

for (const { id, label, checked } of defaultRadios) {
  if (checked) {
    s[0] += `\n    <${c[0]}\n      type="${c[1]}"\n      name="flexRadioDefault"\n      id="${id}"\n      label="${label}"\n      defaultChecked\n    />`
    s[1] += `\n    ${c[0]}#${id}(\n      type="${c[1]}",\n      name="flexRadioDefault",\n      label="${label}",\n      defaultChecked\n    )`
  } else {
    s[0] += `\n    <${c[0]} type="${c[1]}" name="flexRadioDefault" id="${id}" label="${label}" />`
    s[1] += `\n    ${c[0]}#${id}(type="${c[1]}", name="flexRadioDefault", label="${label}")`
  }
}

for (const [idx, val] of vModelRadios.entries()) {
  const id = `flexRadioVModel${idx + 1}`
  s[2] += `\n    <${c[0]}\n      id="${id}"\n      type="${c[1]}"\n      name="flexRadioVModel"\n      checked={picked === '${val}'}\n      onChange={() => setPicked('${val}')}\n      inline\n      label="${val}"\n      value="${val}"\n    />`
  s[3] += `\n    ${c[0]}#${id}(\n      type="${c[1]}",\n      name="flexRadioVModel",\n      checked=picked === '${val}',\n      onChange=() => setPicked('${val}'),\n      inline,\n      label="${val}",\n      value="${val}"\n    )`
}

for (const { id, label, checked } of disabledRadios) {
  const chk = checked ? '\n      defaultChecked' : ''
  const pugChk = checked ? ',\n      defaultChecked' : ''
  s[4] += `\n    <${c[0]}\n      type="${c[1]}"\n      name="flexRadioDisabled"\n      id="${id}"\n      label="${label}"${chk}\n      disabled\n    />`
  s[5] += `\n    ${c[0]}#${id}(\n      type="${c[1]}",\n      name="flexRadioDisabled",\n      label="${label}"${pugChk},\n      disabled\n    )`
}

for (const { id, value, label, checked, disabled } of stackedRadios) {
  const extraH = `${checked ? '\n      defaultChecked' : ''}${disabled ? '\n      disabled' : ''}`
  const extraP = `${checked ? ',\n      defaultChecked' : ''}${disabled ? ',\n      disabled' : ''}`
  s[6] += `\n    <${c[0]}\n      type="${c[1]}"\n      name="exampleRadios"\n      id="${id}"\n      value="${value}"\n      label="${label}"${extraH}\n    />`
  s[7] += `\n    ${c[0]}#${id}(\n      type="${c[1]}",\n      name="exampleRadios",\n      value="${value}",\n      label="${label}"${extraP}\n    )`
}

for (const { id, value, label, disabled } of inlineRadios) {
  const dis = disabled ? ' disabled' : ''
  const pugDis = disabled ? ', disabled' : ''
  s[8] += `\n    <${c[0]} inline type="${c[1]}" name="inlineRadioOptions" id="${id}" value="${value}" label="${label}"${dis} />`
  s[9] += `\n    ${c[0]}#${id}(inline, type="${c[1]}", name="inlineRadioOptions", value="${value}", label="${label}"${pugDis})`
}

for (const { id, value, label, disabled } of reverseRadios) {
  if (disabled) {
    s[10] += `\n    <${c[0]}\n      reverse\n      type="${c[1]}"\n      name="reverseRadioOptions"\n      id="${id}"\n      value="${value}"\n      label="${label}"\n      disabled\n    />`
    s[11] += `\n    ${c[0]}#${id}(\n      reverse,\n      type="${c[1]}",\n      name="reverseRadioOptions",\n      value="${value}",\n      label="${label}",\n      disabled\n    )`
  } else {
    s[10] += `\n    <${c[0]} reverse type="${c[1]}" name="reverseRadioOptions" id="${id}" value="${value}" label="${label}" />`
    s[11] += `\n    ${c[0]}#${id}(reverse, type="${c[1]}", name="reverseRadioOptions", value="${value}", label="${label}")`
  }
}

for (const { id, label, checked, disabled } of toggleRadios) {
  const extraH = `${checked ? '\n      defaultChecked' : ''}${disabled ? '\n      disabled' : ''}`
  const extraP = `${checked ? ',\n      defaultChecked' : ''}${disabled ? ',\n      disabled' : ''}`
  s[12] += `\n    <${c[0]}\n      type="${c[1]}"\n      button={{ color: 'secondary' }}\n      name="options"\n      id="${id}"\n      autoComplete="off"\n      label="${label}"${extraH}\n    />`
  s[13] += `\n    ${c[0]}#${id}(\n      type="${c[1]}",\n      button={ color: 'secondary' },\n      name="options",\n      autoComplete="off",\n      label="${label}"${extraP}\n    )`
}

for (const { id, color, checked } of outlinedRadios) {
  const chk = checked ? '\n      defaultChecked' : ''
  const pugChk = checked ? ',\n      defaultChecked' : ''
  s[14] += `\n    <${c[0]}\n      type="${c[1]}"\n      button={{ color: '${color}', variant: 'outline' }}\n      name="options-outlined"\n      id="${id}"\n      autoComplete="off"\n      label="${c[10]}"${chk}\n    />`
  s[15] += `\n    ${c[0]}#${id}(\n      type="${c[1]}",\n      button={ color: '${color}', variant: 'outline' },\n      name="options-outlined",\n      autoComplete="off",\n      label="${c[10]}"${pugChk}\n    )`
}

const radioVModelDecl = "const [picked, setPicked] = useState('Four')"

const ex = [
  [c[12](s[0].slice(1), sc[0], true), c[13](s[1].slice(1), sc[0])],
  [
    c[12](
      `${s[2].slice(1)}\n    <div>Picked: {picked}</div>`,
      sc[1],
      true,
      radioVModelDecl
    ),
    c[13](
      `${s[3].slice(1)}\n    div Picked: #{picked}`,
      sc[1],
      radioVModelDecl
    )
  ],
  [c[12](s[4].slice(1), sc[0], true), c[13](s[5].slice(1), sc[0])],
  [c[12](s[6].slice(1), sc[0], true), c[13](s[7].slice(1), sc[0])],
  [c[12](s[8].slice(1), sc[0], true), c[13](s[9].slice(1), sc[0])],
  [c[12](s[10].slice(1), sc[0], true), c[13](s[11].slice(1), sc[0])],
  [
    c[12](
      `  <${c[0]} type="${c[1]}" name="radioNoLabel" id="radioNoLabel" value="" aria-label="..." />`,
      sc[0]
    ),
    c[13](
      `  ${c[0]}#radioNoLabel(type="${c[1]}", name="radioNoLabel", value="", aria-label="...")`,
      sc[0]
    )
  ],
  [c[12](s[12].slice(1), sc[0], true), c[13](s[13].slice(1), sc[0])],
  [c[12](s[14].slice(1), sc[0], true), c[13](s[15].slice(1), sc[0])]
]

const apiItems = [
  {
    name: 'CFormCheck',
    props: [
      {
        name: 'button',
        type: 'boolean | { color?: string, variant?: string, size?: string, shape?: string }',
        desc: '將單選按鈕渲染為按鈕樣式（btn-check）。'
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

export function RadioPage() {
  const [picked, setPicked] = useState('Four')

  return (
    <>
      <h2 id="radios">Radios</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        {defaultRadios.map(({ id, label, checked }) => (
          <CFormCheck
            key={id}
            type="radio"
            name="flexRadioDefault"
            id={id}
            label={label}
            defaultChecked={checked}
          />
        ))}
      </TestDocCard>

      <h3 id="vmodel">vModel</h3>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        {vModelRadios.map((val, idx) => (
          <CFormCheck
            key={val}
            id={`flexRadioVModel${idx + 1}`}
            type="radio"
            name="flexRadioVModel"
            checked={picked === val}
            onChange={() => setPicked(val)}
            inline
            label={val}
            value={val}
          />
        ))}
        <div>Picked: {picked}</div>
      </TestDocCard>

      <h3 id="disabled">Disabled</h3>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {disabledRadios.map(({ id, label, checked }) => (
          <CFormCheck
            key={id}
            type="radio"
            name="flexRadioDisabled"
            id={id}
            label={label}
            defaultChecked={checked}
            disabled
          />
        ))}
      </TestDocCard>

      <h2 id="default-stacked">Default (stacked)</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        {stackedRadios.map(({ id, value, label, checked, disabled }) => (
          <CFormCheck
            key={id}
            type="radio"
            name="exampleRadios"
            id={id}
            value={value}
            label={label}
            defaultChecked={checked}
            disabled={disabled}
          />
        ))}
      </TestDocCard>

      <h2 id="inline">Inline</h2>
      <TestDocCard code={ex[4][0]} jsxCode={ex[4][0]} pugCode={ex[4][1]}>
        {inlineRadios.map(({ id, value, label, disabled }) => (
          <CFormCheck
            key={id}
            inline
            type="radio"
            name="inlineRadioOptions"
            id={id}
            value={value}
            label={label}
            disabled={disabled}
          />
        ))}
      </TestDocCard>

      <h2 id="reverse">Reverse</h2>
      <TestDocCard code={ex[5][0]} jsxCode={ex[5][0]} pugCode={ex[5][1]}>
        {reverseRadios.map(({ id, value, label, disabled }) => (
          <CFormCheck
            key={id}
            reverse
            type="radio"
            name="reverseRadioOptions"
            id={id}
            value={value}
            label={label}
            disabled={disabled}
          />
        ))}
      </TestDocCard>

      <h2 id="without-labels">Without labels</h2>
      <TestDocCard code={ex[6][0]} jsxCode={ex[6][0]} pugCode={ex[6][1]}>
        <CFormCheck
          type="radio"
          name="radioNoLabel"
          id="radioNoLabel"
          value=""
          aria-label="..."
        />
      </TestDocCard>

      <h2 id="toggle-buttons">Toggle buttons</h2>
      <TestDocCard code={ex[7][0]} jsxCode={ex[7][0]} pugCode={ex[7][1]}>
        {toggleRadios.map(({ id, label, checked, disabled }) => (
          <CFormCheck
            key={id}
            type="radio"
            button={{ color: 'secondary' }}
            name="options"
            id={id}
            autoComplete="off"
            label={label}
            defaultChecked={checked}
            disabled={disabled}
          />
        ))}
      </TestDocCard>

      <h3 id="outlined-styles">Outlined styles</h3>
      <TestDocCard code={ex[8][0]} jsxCode={ex[8][0]} pugCode={ex[8][1]}>
        {outlinedRadios.map(({ id, color, checked }) => (
          <CFormCheck
            key={id}
            type="radio"
            button={{ color, variant: 'outline' }}
            name="options-outlined"
            id={id}
            autoComplete="off"
            label={c[10]}
            defaultChecked={checked}
          />
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default RadioPage
