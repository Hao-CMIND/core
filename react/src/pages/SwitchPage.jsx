/**
 * 開關切換組件文檔與實體驗證頁面 (SwitchPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CFormSwitch } from '@/coreui/components/CFormSwitch.jsx'

const c = [
  'CFormSwitch',
  'switch checkbox input',
  'reverse switch',
  (prefix) => `${prefix} ${c[1]}`,
  (list) => `import React from 'react'\nimport { ${list.join(', ')} } from '@coreui/react'`,
  (body, script, isFragment = false) =>
    isFragment
      ? `${script}\n\nexport const Example = () => (\n  <>\n${body}\n  </>\n)`
      : `${script}\n\nexport const Example = () => (\n${body}\n)`,
  (body, script) => `${script}\n\nexport const Example = () => pug\`\n${body}\n\``
]

const exampleItems = [
  { id: 'formSwitchCheckDefault', label: c[3]('Default') },
  { id: 'formSwitchCheckChecked', label: c[3]('Checked'), defaultChecked: true },
  { id: 'formSwitchCheckDisabled', label: c[3]('Disabled'), disabled: true },
  {
    id: 'formSwitchCheckCheckedDisabled',
    label: c[3]('Disabled checked'),
    defaultChecked: true,
    disabled: true,
    multi: true
  }
]

const sizingItems = [
  { id: 'formSwitchCheckDefaultNormal', label: c[3]('Default') },
  { id: 'formSwitchCheckDefaultLg', size: 'lg', label: c[3]('Large') },
  { id: 'formSwitchCheckDefaultXL', size: 'xl', label: c[3]('Extra large') }
]

const reverseItems = [
  { id: 'reverseFormSwitch1', reverse: true, type: 'radio', label: 'Reverse switch' },
  {
    id: 'reverseFormSwitch2',
    reverse: true,
    type: 'radio',
    label: 'Disabled reverse switch',
    disabled: true,
    multiH: true
  }
]

const sc = [c[4]([c[0]])]
const s = Array(6).fill('')

for (const item of exampleItems) {
  const flagsH = `${item.defaultChecked ? ' defaultChecked' : ''}${item.disabled ? ' disabled' : ''}`
  const flagsP = `${item.defaultChecked ? ', defaultChecked' : ''}${item.disabled ? ', disabled' : ''}`
  if (item.multi) {
    s[0] += `\n    <${c[0]}\n      label="${item.label}"\n      id="${item.id}"\n      defaultChecked\n      disabled\n    />`
    s[1] += `\n    ${c[0]}#${item.id}(\n      label="${item.label}",\n      defaultChecked,\n      disabled\n    )`
  } else {
    s[0] += `\n    <${c[0]} label="${item.label}" id="${item.id}"${flagsH} />`
    s[1] += `\n    ${c[0]}#${item.id}(label="${item.label}"${flagsP})`
  }
}

for (const item of sizingItems) {
  const preH = item.size ? ` size="${item.size}"` : ''
  const preP = item.size ? `size="${item.size}", ` : ''
  s[2] += `\n    <${c[0]}${preH} label="${item.label}" id="${item.id}" />`
  s[3] += `\n    ${c[0]}#${item.id}(${preP}label="${item.label}")`
}

for (const item of reverseItems) {
  const flagsH = item.disabled ? ' disabled' : ''
  const flagsP = item.disabled ? ', disabled' : ''
  if (item.multiH) {
    s[4] += `\n    <${c[0]}\n      reverse\n      type="radio"\n      id="${item.id}"\n      label="${item.label}"\n      disabled\n    />`
    s[5] += `\n    ${c[0]}#${item.id}(\n      reverse,\n      type="radio",\n      label="${item.label}",\n      disabled\n    )`
  } else {
    s[4] += `\n    <${c[0]} reverse type="radio" id="${item.id}" label="${item.label}"${flagsH} />`
    s[5] += `\n    ${c[0]}#${item.id}(reverse, type="radio", label="${item.label}"${flagsP})`
  }
}

const ex = [
  [c[5](s[0].slice(1), sc[0], true), c[6](s[1].slice(1), sc[0])],
  [c[5](s[2].slice(1), sc[0], true), c[6](s[3].slice(1), sc[0])],
  [c[5](s[4].slice(1), sc[0], true), c[6](s[5].slice(1), sc[0])]
]

const apiItems = [
  {
    name: 'CFormSwitch',
    props: [
      { name: 'className', type: 'string', desc: '自訂根容器 CSS 類別名稱。' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用開關控制項。' },
      { name: 'id', type: 'string', desc: '設定在 input 的 id，並作為關聯 label 的 htmlFor。' },
      {
        name: 'invalid',
        type: 'boolean',
        default: 'false',
        desc: '標示為無效狀態，容器與 input 加上 is-invalid class。'
      },
      { name: 'label', type: 'ReactNode', desc: '控制項關聯的標籤文字或節點。' },
      {
        name: 'reverse',
        type: 'boolean',
        default: 'false',
        desc: '反向排列，開關在標籤右側（form-check-reverse）。'
      },
      {
        name: 'size',
        type: "'lg' | 'xl'",
        desc: '開關尺寸，套用 form-switch-{size} class；未設定為預設尺寸。'
      },
      { name: 'type', type: 'string', default: "'checkbox'", desc: '輸入控制項類型。' },
      {
        name: 'valid',
        type: 'boolean',
        default: 'false',
        desc: '標示為有效狀態，容器與 input 加上 is-valid class。'
      }
    ]
  }
]

export function SwitchPage() {
  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        {exampleItems.map((item) => (
          <CFormSwitch
            key={item.id}
            id={item.id}
            label={item.label}
            defaultChecked={item.defaultChecked}
            disabled={item.disabled}
          />
        ))}
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        {sizingItems.map((item) => (
          <CFormSwitch
            key={item.id}
            id={item.id}
            size={item.size}
            label={item.label}
          />
        ))}
      </TestDocCard>

      <h2 id="reverse">Reverse</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {reverseItems.map((item) => (
          <CFormSwitch
            key={item.id}
            id={item.id}
            reverse={item.reverse}
            type={item.type}
            label={item.label}
            disabled={item.disabled}
          />
        ))}
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default SwitchPage
