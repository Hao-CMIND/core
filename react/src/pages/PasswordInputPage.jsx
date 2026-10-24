/**
 * 密碼輸入框組件文檔與實體驗證頁面 (PasswordInputPage)
 * 遵循 doc-page-rules：以 c 變數減少重複文字、TestDocCard 範例展示、支援 JSX 與 PUG 雙語法、ApiTable
 */
import React, { useState } from 'react'
import TestDocCard from '@/components/TestDocCard.jsx'
import ApiTable from '@/components/ApiTable.jsx'
import { CForm } from '@/coreui/components/CForm.jsx'
import { CPasswordInput } from '@/coreui/components/CPasswordInput.jsx'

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
  'CForm',
  'CPasswordInput',
  ['Password', 'Password with value', 'Password with controlled state'],
  'Enter your password',
  'Top secret',
  'Readonly',
  'You can copy this',
  (s) => `${s} password input`,
  (s) => `${s} input`,
  (s) => `${s} input example`,
  (list, hook = false) => {
    const hookImport = hook ? ', { useState }' : ''
    return `import React${hookImport} from 'react'\nimport { ${list.join(', ')} } from '@coreui/react-pro'`
  },
  (body, script, isFragment = false, stateDecl = '') => {
    if (stateDecl) {
      return `${script}\n\nexport const Example = () => {\n  ${stateDecl}\n\n  return (\n${body}\n  )\n}`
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

const sc = [
  `${c[10]([c[0], c[1]], true)}`,
  `${c[10]([c[1]])}`
]

const s = Array(2).fill('')

for (const [label, sz] of sizeItems) {
  const szAttr = sz ? `size="${sz}" ` : ''
  const pszAttr = sz ? `size="${sz}", ` : ''
  const attrs = `${szAttr}placeholder="${c[7](label)}" aria-label="${c[8](label)}"`
  const pAttrs = `${pszAttr}placeholder="${c[7](label)}", aria-label="${c[8](label)}"`
  s[0] += `\n    <${c[1]} ${attrs} />`
  s[1] += `\n    ${c[1]}(${pAttrs})`
}

const roAttrs = `      placeholder="${c[8](c[5])}"\n      aria-label="${c[9](c[5])}"\n      value="${c[6]}"\n      readOnly`
const roPugAttrs = `placeholder="${c[8](c[5])}", aria-label="${c[9](c[5])}", value="${c[6]}", readOnly`

const ex = [
  [
    `    <${c[0]}>
      <div className="mb-3">
        <${c[1]} label="${c[2][0]}" placeholder="${c[3]}" />
      </div>
      <div className="mb-3">
        <${c[1]}
          label="${c[2][1]}"
          placeholder="${c[3]}"
          value="${c[4]}"
        />
      </div>
      <div>
        <${c[1]}
          label="${c[2][2]}"
          placeholder="${c[3]}"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
    </${c[0]}>`,
    `    ${c[0]}
      div.mb-3
        ${c[1]}(label="${c[2][0]}", placeholder="${c[3]}")
      div.mb-3
        ${c[1]}(label="${c[2][1]}", placeholder="${c[3]}", value="${c[4]}")
      div
        ${c[1]}(label="${c[2][2]}", placeholder="${c[3]}", value=password, onChange=(e) => setPassword(e.target.value))`,
    0,
    false,
    "const [password, setPassword] = useState('Top secret')"
  ],
  [s[0].slice(1), s[1].slice(1), 1, true, ''],
  [
    `    <${c[1]} placeholder="${c[8](disabledItems[0][0])}" aria-label="${c[9](disabledItems[0][0])}" disabled />
    <${c[1]}
      placeholder="${c[8](disabledItems[1][0])}"
      aria-label="${c[9](disabledItems[1][0])}"
      disabled
      readOnly
    />`,
    `    ${c[1]}(placeholder="${c[8](disabledItems[0][0])}", aria-label="${c[9](disabledItems[0][0])}", disabled)
    ${c[1]}(placeholder="${c[8](disabledItems[1][0])}", aria-label="${c[9](disabledItems[1][0])}", disabled, readOnly)`,
    1,
    true,
    ''
  ],
  [
    `    <${c[1]}
${roAttrs}
    />`,
    `    ${c[1]}(${roPugAttrs})`,
    1,
    false,
    ''
  ]
].map(([h, p, i, isFrag, stateDecl]) => [c[11](h, sc[i], isFrag, stateDecl), c[12](p, sc[i], stateDecl)])

const apiItems = [
  {
    name: c[1],
    note: '此元件其餘原生屬性（如 placeholder、name、aria-describedby）與 className 會直接套用在內部的 <input> 控制項上。',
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
        desc: '延遲觸發 onChange 回呼；true 為 500 毫秒，數字為指定毫秒數，false 則即時觸發。'
      },
      { name: 'disabled', type: 'boolean', default: 'false', desc: '停用控制項。' },
      {
        name: 'feedback',
        type: 'string',
        desc: '通用回饋文字，僅在 valid 或 invalid 為 true 時顯示。'
      },
      {
        name: 'feedbackInvalid',
        type: 'string',
        desc: '無效回饋文字，有值就會渲染（invalid-feedback）。'
      },
      {
        name: 'feedbackValid',
        type: 'string',
        desc: '有效回饋文字，有值就會渲染（valid-feedback）。'
      },
      {
        name: 'floatingClassName',
        type: 'string',
        desc: '浮動標籤容器的額外 class。'
      },
      {
        name: 'floatingLabel',
        type: 'string',
        desc: '浮動標籤文字；設定後控制項會包在 form-floating 容器內。'
      },
      { name: 'id', type: 'string', desc: '設定在控制項的 id，並作為標籤的 htmlFor。' },
      { name: 'invalid', type: 'boolean', default: 'false', desc: '標示為無效狀態，控制項加上 is-invalid class。' },
      { name: 'label', type: 'string', desc: '控制項上方的標籤文字（label.form-label）。' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: '設為唯讀。' },
      {
        name: 'showPassword',
        type: 'boolean',
        default: 'false',
        desc: '初始是否顯示密碼明文。'
      },
      { name: 'size', type: "'sm' | 'lg'", desc: '輸入框尺寸，套用 form-control-{size} class。' },
      {
        name: 'text',
        type: 'string',
        desc: '控制項下方的說明文字（form-text）。'
      },
      {
        name: 'tooltipFeedback',
        type: 'boolean',
        default: 'false',
        desc: '回饋訊息改用 tooltip 樣式。'
      },
      { name: 'valid', type: 'boolean', default: 'false', desc: '標示為有效狀態，控制項加上 is-valid class。' },
      { name: 'value', type: 'string', desc: '輸入框的值。' }
    ],
    events: [
      {
        name: 'onChange',
        args: '(event: React.ChangeEvent<HTMLInputElement>)',
        desc: '輸入值改變時觸發。'
      }
    ]
  }
]

export function PasswordInputPage() {
  const [password, setPassword] = useState(c[4])

  return (
    <>
      <h2 id="example">Example</h2>
      <TestDocCard code={ex[0][0]} jsxCode={ex[0][0]} pugCode={ex[0][1]}>
        <CForm onSubmit={(e) => e.preventDefault()}>
          <div className="mb-3">
            <CPasswordInput label={c[2][0]} placeholder={c[3]} />
          </div>
          <div className="mb-3">
            <CPasswordInput
              label={c[2][1]}
              placeholder={c[3]}
              value={c[4]}
            />
          </div>
          <div>
            <CPasswordInput
              label={c[2][2]}
              placeholder={c[3]}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </CForm>
      </TestDocCard>

      <h2 id="sizing">Sizing</h2>
      <TestDocCard code={ex[1][0]} jsxCode={ex[1][0]} pugCode={ex[1][1]}>
        {sizeItems.map((item) => (
          <CPasswordInput
            key={item[0]}
            size={item[1]}
            placeholder={c[7](item[0])}
            aria-label={c[8](item[0])}
          />
        ))}
      </TestDocCard>

      <h2 id="disabled">Disabled</h2>
      <TestDocCard code={ex[2][0]} jsxCode={ex[2][0]} pugCode={ex[2][1]}>
        {disabledItems.map((item) => (
          <CPasswordInput
            key={item[0]}
            placeholder={c[8](item[0])}
            aria-label={c[9](item[0])}
            disabled
            readOnly={item[1]}
          />
        ))}
      </TestDocCard>

      <h2 id="readonly">Readonly</h2>
      <TestDocCard code={ex[3][0]} jsxCode={ex[3][0]} pugCode={ex[3][1]}>
        <CPasswordInput
          placeholder={c[8](c[5])}
          aria-label={c[9](c[5])}
          value={c[6]}
          readOnly
        />
      </TestDocCard>

      <ApiTable items={apiItems} />
    </>
  )
}

export default PasswordInputPage
